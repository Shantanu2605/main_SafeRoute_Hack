export interface PlaceSuggestion {
  name: string;
  lat: number;
  lng: number;
  type?: string;
  subtitle?: string;
}

/**
 * Curated real coordinates for major Delhi NCR landmarks, metro stations,
 * hospitals, universities, markets, and satellite city hubs.
 * Powers 0ms instant autocomplete even when offline or without the backend.
 */
export const DELHI_NCR_PLACES: PlaceSuggestion[] = [
  { name: 'Connaught Place, Central Delhi', lat: 28.6328, lng: 77.2197, type: 'hub', subtitle: 'Central Delhi • Rajiv Chowk' },
  { name: 'Rajiv Chowk Metro Station', lat: 28.6328, lng: 77.2197, type: 'metro', subtitle: 'Yellow & Blue Line Interchange' },
  { name: 'India Gate, Rajpath', lat: 28.6129, lng: 77.2295, type: 'landmark', subtitle: 'Central Delhi • Kartavya Path' },
  { name: 'New Delhi Railway Station (NDLS)', lat: 28.6428, lng: 77.2191, type: 'transit', subtitle: 'Paharganj & Ajmeri Gate' },
  { name: 'Old Delhi Railway Station', lat: 28.6619, lng: 77.2274, type: 'transit', subtitle: 'Chandni Chowk, North Delhi' },
  { name: 'Chandni Chowk', lat: 28.6506, lng: 77.2303, type: 'market', subtitle: 'Old Delhi • Red Fort Road' },
  { name: 'Red Fort (Lal Qila)', lat: 28.6562, lng: 77.2410, type: 'landmark', subtitle: 'Old Delhi Heritage Zone' },
  { name: 'Kashmere Gate ISBT', lat: 28.6675, lng: 77.2282, type: 'transit', subtitle: 'North Delhi Metro & Bus Terminal' },
  { name: 'Khan Market', lat: 28.6001, lng: 77.2270, type: 'market', subtitle: 'Central Delhi • Lutyens Zone' },
  { name: 'Janpath Market', lat: 28.6258, lng: 77.2194, type: 'market', subtitle: 'Central Delhi' },
  { name: 'Karol Bagh', lat: 28.6519, lng: 77.1909, type: 'market', subtitle: 'Central-West Delhi' },
  { name: 'AIIMS New Delhi', lat: 28.5672, lng: 77.2100, type: 'hospital', subtitle: 'South Delhi • 24x7 Emergency' },
  { name: 'Safdarjung Hospital', lat: 28.5680, lng: 77.2063, type: 'hospital', subtitle: 'South Delhi • Ring Road' },
  { name: 'Hauz Khas Village', lat: 28.5535, lng: 77.1945, type: 'hub', subtitle: 'South Delhi • Deer Park' },
  { name: 'Hauz Khas Metro Station', lat: 28.5433, lng: 77.2066, type: 'metro', subtitle: 'Yellow & Magenta Line' },
  { name: 'IIT Delhi', lat: 28.5450, lng: 77.1926, type: 'campus', subtitle: 'Hauz Khas, South Delhi' },
  { name: 'Delhi University (North Campus)', lat: 28.6863, lng: 77.2090, type: 'campus', subtitle: 'Vishwavidyalaya Metro' },
  { name: 'Jawaharlal Nehru University (JNU)', lat: 28.5402, lng: 77.1665, type: 'campus', subtitle: 'Munirka, South West Delhi' },
  { name: 'Jamia Millia Islamia', lat: 28.5616, lng: 77.2802, type: 'campus', subtitle: 'Okhla, South East Delhi' },
  { name: 'NSUT Dwarka', lat: 28.6100, lng: 77.0379, type: 'campus', subtitle: 'Dwarka Sector 3, West Delhi' },
  { name: 'DTU (Delhi Technological University)', lat: 28.7501, lng: 77.1177, type: 'campus', subtitle: 'Bawana Road, Rohini' },
  { name: 'Saket Select CITYWALK', lat: 28.5285, lng: 77.2185, type: 'market', subtitle: 'Saket District Centre, South Delhi' },
  { name: 'Malviya Nagar', lat: 28.5292, lng: 77.2066, type: 'locality', subtitle: 'South Delhi' },
  { name: 'Qutub Minar', lat: 28.5245, lng: 77.1855, type: 'landmark', subtitle: 'Mehrauli, South Delhi' },
  { name: 'Lotus Temple', lat: 28.5535, lng: 77.2588, type: 'landmark', subtitle: 'Kalkaji, South East Delhi' },
  { name: 'Nehru Place', lat: 28.5494, lng: 77.2519, type: 'hub', subtitle: 'South East Delhi • Tech Market' },
  { name: 'Lajpat Nagar Central Market', lat: 28.5677, lng: 77.2433, type: 'market', subtitle: 'South Delhi' },
  { name: 'Greater Kailash (GK-1 M Block)', lat: 28.5492, lng: 77.2345, type: 'market', subtitle: 'South Delhi' },
  { name: 'South Extension (South Ex)', lat: 28.5684, lng: 77.2216, type: 'market', subtitle: 'South Delhi • Ring Road' },
  { name: 'Sarojini Nagar Market', lat: 28.5772, lng: 77.1961, type: 'market', subtitle: 'South West Delhi' },
  { name: 'Dilli Haat INA', lat: 28.5733, lng: 77.2085, type: 'landmark', subtitle: 'INA Metro, South Delhi' },
  { name: 'Humayun\'s Tomb', lat: 28.5933, lng: 77.2507, type: 'landmark', subtitle: 'Nizamuddin East' },
  { name: 'Hazrat Nizamuddin Railway Station', lat: 28.5877, lng: 77.2510, type: 'transit', subtitle: 'South East Delhi' },
  { name: 'Akshardham Temple', lat: 28.6127, lng: 77.2773, type: 'landmark', subtitle: 'East Delhi • NH-24' },
  { name: 'Anand Vihar ISBT & Terminal', lat: 28.6469, lng: 77.3160, type: 'transit', subtitle: 'East Delhi' },
  { name: 'Mayur Vihar Phase 1', lat: 28.6078, lng: 77.2950, type: 'locality', subtitle: 'East Delhi' },
  { name: 'Preet Vihar', lat: 28.6400, lng: 77.2952, type: 'locality', subtitle: 'East Delhi' },
  { name: 'Laxmi Nagar', lat: 28.6304, lng: 77.2773, type: 'market', subtitle: 'East Delhi' },
  { name: 'Shahdara', lat: 28.6731, lng: 77.2896, type: 'locality', subtitle: 'North East Delhi' },
  { name: 'Vasant Kunj (Ambience / Promenade)', lat: 28.5293, lng: 77.1528, type: 'hub', subtitle: 'South West Delhi' },
  { name: 'Chanakyapuri', lat: 28.5970, lng: 77.1865, type: 'locality', subtitle: 'Diplomatic Enclave, Central Delhi' },
  { name: 'Dhaula Kuan', lat: 28.5919, lng: 77.1616, type: 'transit', subtitle: 'Airport Express Line Interchange' },
  { name: 'IGI Airport Terminal 3 (T3)', lat: 28.5562, lng: 77.1000, type: 'transit', subtitle: 'Indira Gandhi International Airport' },
  { name: 'Aerocity', lat: 28.5508, lng: 77.1204, type: 'hub', subtitle: 'IGI Airport Hospitality District' },
  { name: 'Dwarka Sector 21 Metro', lat: 28.5523, lng: 77.0586, type: 'metro', subtitle: 'Blue Line & Airport Express' },
  { name: 'Dwarka Sector 12', lat: 28.5921, lng: 77.0460, type: 'locality', subtitle: 'South West Delhi' },
  { name: 'Janakpuri West', lat: 28.6295, lng: 77.0779, type: 'locality', subtitle: 'West Delhi' },
  { name: 'Rajouri Garden', lat: 28.6415, lng: 77.1209, type: 'market', subtitle: 'West Delhi' },
  { name: 'Punjabi Bagh', lat: 28.6682, lng: 77.1286, type: 'locality', subtitle: 'West Delhi' },
  { name: 'Pitampura (Netaji Subhash Place)', lat: 28.6938, lng: 77.1516, type: 'hub', subtitle: 'North West Delhi' },
  { name: 'Rohini Sector 18', lat: 28.7383, lng: 77.1398, type: 'locality', subtitle: 'North West Delhi' },
  { name: 'Model Town', lat: 28.7034, lng: 77.1930, type: 'locality', subtitle: 'North Delhi' },
  { name: 'GTB Nagar', lat: 28.6981, lng: 77.2066, type: 'hub', subtitle: 'North Campus Student Hub' },
  { name: 'Kamla Nagar', lat: 28.6806, lng: 77.2044, type: 'market', subtitle: 'North Delhi' },
  { name: 'Noida Sector 18 (Atta Market)', lat: 28.5708, lng: 77.3261, type: 'hub', subtitle: 'Noida • DLF Mall of India' },
  { name: 'Noida Sector 62', lat: 28.6279, lng: 77.3649, type: 'hub', subtitle: 'Noida IT Corridor' },
  { name: 'Botanical Garden Metro, Noida', lat: 28.5642, lng: 77.3340, type: 'metro', subtitle: 'Blue & Magenta Line' },
  { name: 'Cyber City (DLF CyberHub), Gurugram', lat: 28.4950, lng: 77.0895, type: 'hub', subtitle: 'Gurugram Corporate Hub' },
  { name: 'MG Road, Gurugram', lat: 28.4808, lng: 77.0802, type: 'hub', subtitle: 'Gurugram • Yellow Line' },
  { name: 'HUDA City Centre (Millennium City), Gurugram', lat: 28.4595, lng: 77.0725, type: 'metro', subtitle: 'Gurugram Yellow Line' },
  { name: 'Vaishali, Ghaziabad', lat: 28.6494, lng: 77.3398, type: 'locality', subtitle: 'Ghaziabad • Blue Line' },
  { name: 'Indirapuram, Ghaziabad', lat: 28.6415, lng: 77.3714, type: 'locality', subtitle: 'Ghaziabad NCR' },
  { name: 'Faridabad Sector 15', lat: 28.3974, lng: 77.3204, type: 'locality', subtitle: 'Faridabad NCR' },
  { name: 'Lodhi Gardens', lat: 28.5931, lng: 77.2197, type: 'landmark', subtitle: 'Central Delhi Park' },
  { name: 'Jantar Mantar', lat: 28.6271, lng: 77.2166, type: 'landmark', subtitle: 'Sansad Marg, Central Delhi' },
  { name: 'Parliament House (Sansad Bhavan)', lat: 28.6172, lng: 77.2082, type: 'landmark', subtitle: 'Central Delhi High Security Zone' },
  { name: 'Paharganj Main Bazaar', lat: 28.6448, lng: 77.2130, type: 'market', subtitle: 'Near NDLS Station' },
  { name: 'Mandi House Metro', lat: 28.6258, lng: 77.2345, type: 'metro', subtitle: 'Cultural Hub, Central Delhi' },
  { name: 'Okhla Industrial Area', lat: 28.5355, lng: 77.2713, type: 'hub', subtitle: 'South East Delhi' },
  { name: 'Kalkaji Mandir Metro', lat: 28.5499, lng: 77.2587, type: 'metro', subtitle: 'Violet & Magenta Line' },
  { name: 'Green Park', lat: 28.5584, lng: 77.2066, type: 'locality', subtitle: 'South Delhi' },
  { name: 'Defence Colony', lat: 28.5733, lng: 77.2325, type: 'locality', subtitle: 'South Delhi' },
  { name: 'Vasant Vihar', lat: 28.5603, lng: 77.1617, type: 'locality', subtitle: 'South West Delhi' },
  { name: 'Rajendra Place', lat: 28.6425, lng: 77.1782, type: 'hub', subtitle: 'Central Delhi' },
  { name: 'Civil Lines', lat: 28.6766, lng: 77.2248, type: 'locality', subtitle: 'North Delhi' },
];

export function searchLocalPlaces(query: string, limit = 8): PlaceSuggestion[] {
  const q = query.trim().toLowerCase();
  if (!q) return DELHI_NCR_PLACES.slice(0, 6);

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: { place: PlaceSuggestion; score: number }[] = [];

  for (const place of DELHI_NCR_PLACES) {
    const haystack = `${place.name} ${place.subtitle || ''} ${place.type || ''}`.toLowerCase();
    const nameLower = place.name.toLowerCase();

    if (nameLower.startsWith(q)) {
      scored.push({ place, score: 100 });
    } else if (nameLower.includes(q)) {
      scored.push({ place, score: 80 });
    } else if (haystack.includes(q)) {
      scored.push({ place, score: 60 });
    } else if (tokens.every((t) => haystack.includes(t))) {
      scored.push({ place, score: 45 });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.place);
}
