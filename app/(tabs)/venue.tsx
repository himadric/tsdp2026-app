import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Linking, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/src/context/LanguageContext';
import { translations } from '@/src/data/translations';

const RED = '#991b1b';

const VENUE = {
  latitude: 39.6418,
  longitude: -84.1747,
  name: 'Sinclair Community College – Centerville',
  address: '5800 Clyo Road, Centerville, OH 45459',
};

const HOTEL = {
  name: 'Hampton Inn & Suites Dayton/Centerville',
  address: '6452 Poe Ave, Dayton, OH 45414',
  bookingUrl: 'https://www.hilton.com/en/hotels/daycvhx-hampton-inn-and-suites-dayton-centerville/',
};

function openDirections() {
  const query = encodeURIComponent(VENUE.address);
  const url = Platform.OS === 'ios'
    ? `maps://?q=${query}`
    : `geo:0,0?q=${query}`;
  Linking.openURL(url);
}

function openHotelBooking() {
  Linking.openURL(HOTEL.bookingUrl);
}

function InfoRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={16} color={RED} />
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

export default function VenueScreen() {
  const { lang } = useLanguage();
  const t = translations.venue;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.pageTitle}>{t.title[lang]}</Text>

        {/* Map */}
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: VENUE.latitude,
              longitude: VENUE.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker
              coordinate={{ latitude: VENUE.latitude, longitude: VENUE.longitude }}
              title={VENUE.name}
              description={VENUE.address}
              pinColor={RED}
            />
          </MapView>
        </View>

        {/* Venue card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t.name[lang]}</Text>
          <InfoRow icon="location-outline"   text={t.address[lang]} />
          <InfoRow icon="car-outline"        text={t.parking[lang]} />
          <TouchableOpacity style={styles.btn} onPress={openDirections}>
            <Ionicons name="navigate-outline" size={18} color="#fff" />
            <Text style={styles.btnText}>{t.getDirections[lang]}</Text>
          </TouchableOpacity>
        </View>

        {/* Hotel card */}
        <View style={styles.card}>
          <Text style={styles.cardSubtitle}>{t.hotelTitle[lang]}</Text>
          <Text style={styles.cardTitle}>{t.hotelName[lang]}</Text>
          <InfoRow icon="location-outline" text={t.hotelAddress[lang]} />
          <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={openHotelBooking}>
            <Ionicons name="bed-outline" size={18} color={RED} />
            <Text style={[styles.btnText, styles.btnSecondaryText]}>{t.bookHotel[lang]}</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 20, paddingBottom: 40 },

  pageTitle: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 16 },

  mapContainer: { borderRadius: 16, overflow: 'hidden', marginBottom: 20, height: 220 },
  map:          { flex: 1 },

  card: {
    backgroundColor: '#fef2f2', borderRadius: 16, padding: 16,
    marginBottom: 16, borderLeftWidth: 4, borderLeftColor: RED,
  },
  cardSubtitle: { fontSize: 11, fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
  cardTitle:    { fontSize: 17, fontWeight: '800', color: '#111827', marginBottom: 10 },

  infoRow:  { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 8 },
  infoText: { fontSize: 14, color: '#374151', flex: 1, lineHeight: 20 },

  btn: {
    backgroundColor: RED, borderRadius: 10, paddingVertical: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 8,
  },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  btnSecondary:     { backgroundColor: '#fff', borderWidth: 2, borderColor: RED },
  btnSecondaryText: { color: RED },
});
