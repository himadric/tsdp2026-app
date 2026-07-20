import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/src/context/LanguageContext';
import { translations } from '@/src/data/translations';

const RED = '#991b1b';

const CONTACTS = [
  {
    key: 'email' as const,
    icon: 'mail-outline' as const,
    value: 'tsdp.dayton@gmail.com',
    url: 'mailto:tsdp.dayton@gmail.com',
    color: '#374151',
    bg: '#f9fafb',
  },
  {
    key: 'whatsapp' as const,
    icon: 'logo-whatsapp' as const,
    value: 'WhatsApp Group',
    url: 'https://wa.me/19372001234',
    color: '#15803d',
    bg: '#f0fdf4',
  },
  {
    key: 'facebook' as const,
    icon: 'logo-facebook' as const,
    value: 'facebook.com/pragatiofdayton',
    url: 'https://www.facebook.com/pragatiofdayton',
    color: '#1d4ed8',
    bg: '#eff6ff',
  },
  {
    key: 'website' as const,
    icon: 'globe-outline' as const,
    value: 'pragatiofdayton.org/tsdp',
    url: 'https://pragatiofdayton.org/tsdp',
    color: '#374151',
    bg: '#f9fafb',
  },
  {
    key: 'registration' as const,
    icon: 'person-add-outline' as const,
    value: 'Registration Portal',
    url: 'https://tsdpregistration.azurewebsites.net/',
    color: RED,
    bg: '#fef2f2',
  },
  {
    key: 'brochure' as const,
    icon: 'document-text-outline' as const,
    value: 'fundwiseai.replit.app',
    url: 'https://fundwiseai.replit.app/',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
];

export default function ContactScreen() {
  const { lang } = useLanguage();
  const t = translations.contact;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.pageTitle}>{t.title[lang]}</Text>
        <Text style={styles.pageSubtitle}>{t.subtitle[lang]}</Text>

        <View style={styles.grid}>
          {CONTACTS.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[styles.card, { backgroundColor: item.bg }]}
              onPress={() => Linking.openURL(item.url)}
              activeOpacity={0.75}
            >
              <View style={[styles.iconWrap, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={[styles.cardLabel, { color: item.color }]}>
                {t[item.key][lang]}
              </Text>
              <Text style={styles.cardValue} numberOfLines={1}>{item.value}</Text>
              <Ionicons name="chevron-forward-outline" size={14} color="#9ca3af" style={styles.arrow} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Brochure submission note */}
        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={16} color="#6b7280" />
          <Text style={styles.noteText}>
            For brochure content queries email{' '}
            <Text style={{ color: RED, fontWeight: '700' }}>mchatterjee1@udayton.edu</Text>
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 20, paddingBottom: 40 },

  pageTitle:    { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 4 },
  pageSubtitle: { fontSize: 13, color: '#6b7280', marginBottom: 24 },

  grid: { gap: 10 },

  card: {
    borderRadius: 14, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  iconWrap:  { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  cardLabel: { fontSize: 13, fontWeight: '700', flex: 1 },
  cardValue: { fontSize: 11, color: '#6b7280', position: 'absolute', bottom: 10, left: 72 },
  arrow:     { marginLeft: 'auto' },

  note: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8,
    marginTop: 24, padding: 14, backgroundColor: '#f9fafb',
    borderRadius: 12, borderLeftWidth: 3, borderLeftColor: '#d1d5db',
  },
  noteText: { fontSize: 13, color: '#4b5563', flex: 1, lineHeight: 19 },
});
