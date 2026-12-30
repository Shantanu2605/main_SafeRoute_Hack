import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Plus, Minus, Locate, LocateFixed, Layers, RotateCcw } from 'lucide-react-native';
import { RouteAlternative, IncidentReport } from '@/services/api';
import { lightColors, darkColors, getGlassStyle } from '@/theme/tokens';
import { useTripStore, useUserStore } from '@/store';
import 'leaflet/dist/leaflet.css';

interface WebLeafletMapProps {
  origin?: { name: string; lat: number; lng: number };
  destination?: { name: string; lat: number; lng: number };
  selectedRoute: RouteAlternative | null;
  routes: RouteAlternative[];
  currentLocation: { lat: number; lng: number };
  reports?: IncidentReport[];
  isGpsTracking?: boolean;
  onLocateMe?: () => void;
  isLocating?: boolean;
  safeHavens: { name: string; lat: number; lng: number; type: string }[];
}

type TileStyle = 'street' | 'osm' | 'satellite';

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function WebLeafletMap({
  origin,
  destination,
  selectedRoute,
  routes,
  currentLocation,
  reports = [],
  isGpsTracking = false,
  onLocateMe,
  isLocating = false,
  safeHavens,
}: WebLeafletMapProps) {
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;
  const status = useTripStore((s) => s.status);
  const currentSpeed = useTripStore((s) => s.currentSpeed);
  const selectRoute = useTripStore((s) => s.selectRoute);
  const showSafeHavens = useTripStore((s) => s.showSafeHavens);
  const showHeatmap = useTripStore((s) => s.showHeatmap);

  const isTripActive = status === 'ACTIVE';
  const isSos = status === 'SOS_ACTIVE';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const leafletRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const routesLayerRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const lastFitKeyRef = useRef<string>('');

  const [tileStyle, setTileStyle] = useState<TileStyle>('street');

  // 1. Initialize Leaflet map once
  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current || mapRef.current) return;

    const L = require('leaflet');
    leafletRef.current = L;

    const initCenter: [number, number] = [
      origin?.lat || currentLocation?.lat || 28.6229,
      origin?.lng || currentLocation?.lng || 77.2246,
    ];

    const map = L.map(containerRef.current, {
      center: initCenter,
      zoom: 13,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
    });

    map.attributionControl.setPosition('bottomleft');
    mapRef.current = map;
    routesLayerRef.current = L.layerGroup().addTo(map);
    markersLayerRef.current = L.layerGroup().addTo(map);

    // Ensure proper layout sizing after mount inside flex layout
    const timers = [
      setTimeout(() => map.invalidateSize(), 120),
      setTimeout(() => map.invalidateSize(), 450),
    ];

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routesLayerRef.current = null;
      markersLayerRef.current = null;
      userMarkerRef.current = null;
    };
  }, []);

  // 2. Switch tile provider cleanly when theme or style changes
  useEffect(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    let url = '';
    let attribution = '';
    let maxZoom = 19;
    let subdomains: string[] = [];

    if (tileStyle === 'satellite') {
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Tiles &copy; Esri';
      maxZoom = 19;
    } else if (tileStyle === 'osm') {
      url = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenStreetMap contributors';
      maxZoom = 19;
    } else {
      // Esri World Street Map — crisp Apple-Maps-like styling, 100% free, zero API key!
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Tiles &copy; Esri &copy; OpenStreetMap';
      maxZoom = 19;
    }

    const layer = L.tileLayer(url, {
      attribution,
      maxZoom,
      subdomains,
    });
    layer.addTo(map);
    tileLayerRef.current = layer;

    // Toggle dark-mode CSS filter on street/OSM tiles (no API key needed for dark map!)
    const container = containerRef.current;
    if (container) {
      if (isDarkMode && tileStyle !== 'satellite') {
        container.classList.add('sr-dark-tiles');
      } else {
        container.classList.remove('sr-dark-tiles');
      }
    }
  }, [isDarkMode, tileStyle]);

  // 3. Draw routes & safe havens & origin/destination pins
  useEffect(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    const routesLayer = routesLayerRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !L || !routesLayer || !markersLayer) return;

    routesLayer.clearLayers();
    markersLayer.clearLayers();

    // Draw unselected alternative routes first (clickable!)
    routes
      .filter((r) => r.id !== selectedRoute?.id)
      .forEach((r) => {
        if (!r.geometry || r.geometry.length < 2) return;
        const altLine = L.polyline(r.geometry, {
          color: isDarkMode ? '#64748b' : '#475569',
          weight: 5,
          opacity: 0.55,
          dashArray: '8, 10',
          lineCap: 'round',
          lineJoin: 'round',
        });
        altLine.bindTooltip(
          `<b>${escapeHtml(r.title)}</b><br/>Score: ${Math.round(r.safety_score)}/100 • Tap to switch`,
          { sticky: true }
        );
        altLine.on('click', () => selectRoute(r));
        altLine.addTo(routesLayer);
      });

    // Draw selected route with outer luminous glow + safety-colored segments
    if (selectedRoute?.geometry && selectedRoute.geometry.length >= 2) {
      L.polyline(selectedRoute.geometry, {
        color: selectedRoute.id === 'fastest' ? '#f59e0b' : '#16a36a',
        weight: 14,
        opacity: 0.24,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(routesLayer);

      if (selectedRoute.segments && selectedRoute.segments.length > 0) {
        selectedRoute.segments.forEach((seg) => {
          const segColor =
            seg.category === 'safe'
              ? '#16a36a'
              : seg.category === 'caution'
              ? '#f59e0b'
              : '#ef4444';
          L.polyline(seg.coordinates, {
            color: segColor,
            weight: isTripActive ? 7 : 6,
            opacity: 0.95,
            lineCap: 'round',
            lineJoin: 'round',
          }).addTo(routesLayer);
        });
      } else {
        L.polyline(selectedRoute.geometry, {
          color: selectedRoute.id === 'fastest' ? '#f59e0b' : '#16a36a',
          weight: isTripActive ? 7 : 6,
          opacity: 0.95,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(routesLayer);
      }
    }

    // Origin Marker
    if (origin) {
      const originIcon = L.divIcon({
        className: 'sr-marker-reset',
        html: `<div style="width:20px;height:20px;border-radius:50%;background:#16a36a;border:3px solid #ffffff;box-shadow:0 3px 10px rgba(22,163,106,0.55);display:flex;align-items:center;justify-content:center;"><div style="width:6px;height:6px;border-radius:50%;background:#ffffff;"></div></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });
      L.marker([origin.lat, origin.lng], { icon: originIcon })
        .bindPopup(`<div style="font-family:-apple-system,system-ui,sans-serif;padding:2px 0;"><div style="font-size:10px;font-weight:800;color:#16a36a;text-transform:uppercase;">Start Point</div><div style="font-size:13px;font-weight:700;color:#0b1020;">${escapeHtml(origin.name)}</div></div>`)
        .addTo(markersLayer);
    }

    // Destination Marker
    if (destination) {
      const destIcon = L.divIcon({
        className: 'sr-marker-reset',
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#e53935;border:3px solid #ffffff;box-shadow:0 3px 12px rgba(229,57,53,0.55);display:flex;align-items:center;justify-content:center;"><div style="width:7px;height:7px;border-radius:50%;background:#ffffff;"></div></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      L.marker([destination.lat, destination.lng], { icon: destIcon })
        .bindPopup(`<div style="font-family:-apple-system,system-ui,sans-serif;padding:2px 0;"><div style="font-size:10px;font-weight:800;color:#e53935;text-transform:uppercase;">Destination</div><div style="font-size:13px;font-weight:700;color:#0b1020;">${escapeHtml(destination.name)}</div></div>`)
        .addTo(markersLayer);
    }

    // Weakest stretch caution pin
    if (selectedRoute?.weakest_stretch) {
      const ws = selectedRoute.weakest_stretch;
      const warnIcon = L.divIcon({
        className: 'sr-marker-reset',
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#f59e0b;border:2.5px solid #ffffff;box-shadow:0 2px 8px rgba(245,158,11,0.55);display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:900;font-size:12px;">!</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      L.marker([ws.start_lat, ws.start_lng], { icon: warnIcon })
        .bindTooltip(`<b>Caution Zone</b><br/>${escapeHtml(ws.reason)}`, { direction: 'top' })
        .addTo(markersLayer);
    }

    // Safe Havens (Police & Hospitals)
    if (showSafeHavens) {
      safeHavens.forEach((h) => {
        const isHospital = h.type === 'hospital';
        const bg = isHospital ? '#007aff' : '#16a36a';
        const symbol = isHospital ? 'H' : 'P';
        const havenIcon = L.divIcon({
          className: 'sr-marker-reset',
          html: `<div style="width:22px;height:22px;border-radius:7px;background:${bg};border:2px solid #ffffff;box-shadow:0 2px 8px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:800;font-size:10px;font-family:-apple-system,system-ui,sans-serif;">${symbol}</div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });
        L.marker([h.lat, h.lng], { icon: havenIcon })
          .bindTooltip(`<b>${escapeHtml(h.name)}</b><br/>${isHospital ? '24x7 Hospital Safe Haven' : 'Police Safe Haven'}`, { direction: 'top' })
          .addTo(markersLayer);
      });
    }

    // Incident Heatmap
    if (showHeatmap && reports.length > 0) {
      reports.forEach((rep) => {
        L.circle([rep.lat, rep.lng], {
          radius: 220,
          color: 'transparent',
          fillColor: rep.severity >= 3 ? '#ef4444' : '#f59e0b',
          fillOpacity: 0.28,
        }).addTo(routesLayer);
      });
    }

    // Fit map bounds cleanly when origin/destination/route changes
    const fitKey = `${origin?.lat?.toFixed(4)},${origin?.lng?.toFixed(4)}|${destination?.lat?.toFixed(4)},${destination?.lng?.toFixed(4)}|${selectedRoute?.id || ''}|${selectedRoute?.geometry?.length || 0}`;
    if (fitKey !== lastFitKeyRef.current) {
      lastFitKeyRef.current = fitKey;
      const pts: [number, number][] = [];
      if (origin) pts.push([origin.lat, origin.lng]);
      if (destination) pts.push([destination.lat, destination.lng]);
      if (selectedRoute?.geometry) pts.push(...selectedRoute.geometry);

      if (pts.length >= 2) {
        const bounds = L.latLngBounds(pts);
        map.fitBounds(bounds, { padding: [52, 52], maxZoom: 15, animate: true });
      }
    }
  }, [origin, destination, selectedRoute, routes, showSafeHavens, showHeatmap, reports, isDarkMode, isTripActive, safeHavens, selectRoute]);

  // 4. Update live user GPS dot
  useEffect(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L || !currentLocation) return;

    const pulseColor = isSos ? '#ff3b30' : '#007aff';
    const userIcon = L.divIcon({
      className: 'sr-marker-reset',
      html: `<div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
        <div class="sr-gps-pulse" style="position:absolute;width:26px;height:26px;border-radius:50%;background:${pulseColor};opacity:0.32;"></div>
        <div style="width:14px;height:14px;border-radius:50%;background:${pulseColor};border:3px solid #ffffff;box-shadow:0 2px 8px rgba(0,0,0,0.35);z-index:2;"></div>
      </div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    if (!userMarkerRef.current) {
      userMarkerRef.current = L.marker([currentLocation.lat, currentLocation.lng], {
        icon: userIcon,
        zIndexOffset: 1000,
      }).addTo(map);
    } else {
      userMarkerRef.current.setLatLng([currentLocation.lat, currentLocation.lng]);
      userMarkerRef.current.setIcon(userIcon);
    }

    if (isTripActive && isGpsTracking) {
      map.panTo([currentLocation.lat, currentLocation.lng], { animate: true, duration: 0.6 });
    }
  }, [currentLocation.lat, currentLocation.lng, isSos, isTripActive, isGpsTracking]);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();

  const handleRecenter = () => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;
    const pts: [number, number][] = [];
    if (origin) pts.push([origin.lat, origin.lng]);
    if (destination) pts.push([destination.lat, destination.lng]);
    if (selectedRoute?.geometry) pts.push(...selectedRoute.geometry);
    if (pts.length >= 2) {
      map.fitBounds(L.latLngBounds(pts), { padding: [52, 52], maxZoom: 15, animate: true });
    } else if (currentLocation) {
      map.setView([currentLocation.lat, currentLocation.lng], 14, { animate: true });
    }
  };

  const cycleTileStyle = () => {
    setTileStyle((prev) =>
      prev === 'street' ? 'osm' : prev === 'osm' ? 'satellite' : 'street'
    );
  };

  return (
    <View style={styles.wrapper}>
      {/* Live Leaflet DOM Mount */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          backgroundColor: isDarkMode ? '#0a0f1e' : '#e5ecf6',
          zIndex: 1,
        }}
      />

      {/* Active Travel Telemetry Overlay */}
      {isTripActive && (
        <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.liveBanner]}>
          <View style={styles.liveRow}>
            <View style={[styles.liveDot, { backgroundColor: colors.signal }]} />
            <Text style={[styles.liveTitle, { color: colors.signal }]}>LIVE SAFE CORRIDOR</Text>
            <View style={[styles.speedPill, { backgroundColor: colors.signalSubtle }]}>
              <Text style={[styles.speedText, { color: colors.signal }]}>
                {(currentSpeed * 3.6).toFixed(1)} km/h
              </Text>
            </View>
          </View>
          <Text style={[styles.coordsText, { color: colors.muted }]}>
            {currentLocation.lat.toFixed(4)}°N, {currentLocation.lng.toFixed(4)}°E
          </Text>
        </View>
      )}

      {/* Map Layer Switcher Pill (Street / Satellite / OSM) */}
      <TouchableOpacity
        onPress={cycleTileStyle}
        style={[getGlassStyle(isDarkMode, 'pill'), styles.layerPill]}
        accessibilityRole="button"
        accessibilityLabel="Switch map style"
      >
        <Layers size={14} color={colors.signal} />
        <Text style={[styles.layerText, { color: colors.ink }]}>
          {tileStyle === 'street' ? 'Street' : tileStyle === 'osm' ? 'OSM' : 'Satellite'}
        </Text>
      </TouchableOpacity>

      {/* Glass Zoom & Fit Controls */}
      <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.zoomPad]}>
        <TouchableOpacity
          onPress={handleZoomIn}
          style={[styles.zoomBtn, { borderBottomWidth: 1, borderBottomColor: colors.lineSubtle }]}
          accessibilityLabel="Zoom in"
        >
          <Plus size={16} color={colors.ink} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleZoomOut}
          style={[styles.zoomBtn, { borderBottomWidth: 1, borderBottomColor: colors.lineSubtle }]}
          accessibilityLabel="Zoom out"
        >
          <Minus size={16} color={colors.ink} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleRecenter} style={styles.zoomBtn} accessibilityLabel="Fit route">
          <RotateCcw size={14} color={colors.muted} />
        </TouchableOpacity>
      </View>

      {/* Floating GPS Button */}
      {onLocateMe && (
        <TouchableOpacity
          onPress={onLocateMe}
          style={[
            getGlassStyle(isDarkMode, 'pill'),
            styles.gpsFab,
            isGpsTracking && {
              backgroundColor: colors.signal,
              borderColor: 'rgba(255,255,255,0.65)',
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Center on GPS location"
        >
          {isLocating ? (
            <ActivityIndicator size="small" color={isGpsTracking ? '#ffffff' : colors.signal} />
          ) : isGpsTracking ? (
            <LocateFixed size={19} color="#ffffff" />
          ) : (
            <Locate size={19} color={colors.ink} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    position: 'relative',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  layerPill: {
    position: 'absolute',
    bottom: 24,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    zIndex: 500,
  },
  layerText: {
    fontSize: 12,
    fontWeight: '700',
  },
  zoomPad: {
    position: 'absolute',
    top: 62,
    right: 12,
    borderRadius: 16,
    overflow: 'hidden',
    zIndex: 500,
  },
  zoomBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gpsFab: {
    position: 'absolute',
    bottom: 102,
    right: 22,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 500,
  },
  liveBanner: {
    position: 'absolute',
    top: 62,
    left: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    zIndex: 500,
  },
  liveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  liveTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  speedPill: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 999,
  },
  speedText: {
    fontSize: 10,
    fontWeight: '700',
  },
  coordsText: {
    fontSize: 10,
    marginTop: 2,
    fontWeight: '600',
  },
});
