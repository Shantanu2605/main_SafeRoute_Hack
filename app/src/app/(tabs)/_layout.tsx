import React from 'react';
import { Tabs } from 'expo-router';
import { View, Platform, StyleSheet, ColorValue } from 'react-native';
import { Map, Navigation, Shield, User } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle } from '@/theme/tokens';
import { useUserStore } from '@/store';
import { CheckInModal } from '@/components/ui/CheckInModal';
import { CalmSOSModal } from '@/components/ui/CalmSOSModal';

export default function TabLayout() {
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;
  const pillGlass = getGlassStyle(isDarkMode, 'elevated');

  const renderTabIcon = (
    IconComp: any,
    color: ColorValue,
    focused: boolean,
    size?: number
  ) => (
    <View
      style={[
        styles.iconPill,
        focused && {
          backgroundColor: isDarkMode
            ? 'rgba(59, 158, 255, 0.22)'
            : 'rgba(0, 122, 255, 0.14)',
          borderColor: isDarkMode
            ? 'rgba(100, 180, 255, 0.35)'
            : 'rgba(0, 122, 255, 0.22)',
          borderWidth: 1,
        },
      ]}
    >
      <IconComp
        color={focused ? colors.signal : color}
        size={size || 20}
        strokeWidth={focused ? 2.4 : 1.9}
      />
    </View>
  );

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: 'transparent' },
          tabBarActiveTintColor: colors.signal,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: [
            pillGlass,
            styles.floatingTabBar,
            Platform.OS === 'web'
              ? ({
                  position: 'fixed',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 'min(92vw, 440px)',
                  bottom: 14,
                } as any)
              : {
                  position: 'absolute',
                  left: 16,
                  right: 16,
                  bottom: 14,
                },
          ],
          tabBarItemStyle: {
            paddingVertical: 4,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
            letterSpacing: 0.1,
            marginTop: 1,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Map',
            tabBarIcon: ({ color, size, focused }) =>
              renderTabIcon(Map, color, focused, size ? Math.min(size, 20) : 20),
            tabBarAccessibilityLabel: 'Map tab, navigation and route planning',
          }}
        />
        <Tabs.Screen
          name="trips"
          options={{
            title: 'Trips',
            tabBarIcon: ({ color, size, focused }) =>
              renderTabIcon(Navigation, color, focused, size ? Math.min(size, 20) : 20),
            tabBarAccessibilityLabel: 'Trips tab, active and past journeys',
          }}
        />
        <Tabs.Screen
          name="safety"
          options={{
            title: 'Safety',
            tabBarIcon: ({ color, size, focused }) =>
              renderTabIcon(Shield, color, focused, size ? Math.min(size, 20) : 20),
            tabBarAccessibilityLabel: 'Safety tab, community reports and safe havens',
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size, focused }) =>
              renderTabIcon(User, color, focused, size ? Math.min(size, 20) : 20),
            tabBarAccessibilityLabel: 'Profile tab, trusted contacts and emergency settings',
          }}
        />
      </Tabs>
      <CheckInModal />
      <CalmSOSModal />
    </>
  );
}

const styles = StyleSheet.create({
  floatingTabBar: {
    height: 66,
    borderRadius: 34,
    paddingHorizontal: 10,
    paddingBottom: 6,
    paddingTop: 6,
    borderTopWidth: 1,
  },
  iconPill: {
    width: 44,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
