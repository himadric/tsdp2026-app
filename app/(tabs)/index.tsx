import { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Linking, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/src/context/LanguageContext';
import { translations } from '@/src/data/translations';

const PUJA_DATE = new Date('2026-10-16T09:00:00');
const RED = '#991b1b';
const REGISTRATION_URL = 'https://tsdpregistration.azurewebsites.net/';

interface TimeLeft { days: number; hours: number; minutes: number; seconds: number }

function getTimeLeft(): TimeLeft {
  const diff = PUJA_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.unit}>
      <Text style={styles.unitValue}>{String(value).padStart(2, '0')}</Text>
      <Text style={styles.unitLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const { lang, setLang } = useLanguage();
  const t = translations.home;
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{t.greeting[lang]}</Text>
            <Text style={styles.title}>{t.title[lang]}</Text>
            <Text style={styles.year}>{t.year[lang]}</Text>
          </View>
          {/* Language toggle */}
          <View style={styles.langToggle}>
            <TouchableOpacity onPress={() => setLang('en')} style={[styles.langBtn, lang === 'en' && styles.langBtnActive]}>
              <Text style={[styles.langText, lang === 'en' && styles.langTextActive]}>EN</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setLang('bn')} style={[styles.langBtn, lang === 'bn' && styles.langBtnActive]}>
              <Text style={[styles.langText, lang === 'bn' && styles.langTextActive]}>বাং</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Event info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={18} color={RED} />
            <Text style={styles.infoText}>{t.dates[lang]}</Text>
          </View>
          <View style={[styles.infoRow, { marginTop: 8 }]}>
            <Ionicons name="location-outline" size={18} color={RED} />
            <Text style={styles.infoText}>{t.venue[lang]}</Text>
          </View>
        </View>

        {/* Countdown */}
        <View style={styles.countdownCard}>
          <Text style={styles.countdownLabel}>{t.countdown[lang]}</Text>
          {timeLeft && (
            <View style={styles.countdownRow}>
              <CountdownUnit value={timeLeft.days}    label={t.days[lang]} />
              <Text style={styles.colon}>:</Text>
              <CountdownUnit value={timeLeft.hours}   label={t.hours[lang]} />
              <Text style={styles.colon}>:</Text>
              <CountdownUnit value={timeLeft.minutes} label={t.minutes[lang]} />
              <Text style={styles.colon}>:</Text>
              <CountdownUnit value={timeLeft.seconds} label={t.seconds[lang]} />
            </View>
          )}
        </View>

        {/* CTA buttons */}
        <TouchableOpacity style={styles.btnPrimary} onPress={() => Linking.openURL(REGISTRATION_URL)}>
          <Ionicons name="person-add-outline" size={18} color="#fff" />
          <Text style={styles.btnPrimaryText}>{t.register[lang]}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSecondary} onPress={() => router.push('/(tabs)/schedule')}>
          <Ionicons name="calendar-outline" size={18} color={RED} />
          <Text style={styles.btnSecondaryText}>{t.viewSchedule[lang]}</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 20, paddingBottom: 40 },

  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    marginBottom: 24,
  },
  greeting: { fontSize: 14, color: '#6b7280', marginBottom: 2 },
  title:    { fontSize: 22, fontWeight: '800', color: '#111827', lineHeight: 28 },
  year:     { fontSize: 28, fontWeight: '900', color: '#991b1b', lineHeight: 34 },

  langToggle: { flexDirection: 'row', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, overflow: 'hidden', marginTop: 4 },
  langBtn:     { paddingHorizontal: 10, paddingVertical: 5 },
  langBtnActive: { backgroundColor: '#991b1b' },
  langText:    { fontSize: 12, fontWeight: '700', color: '#6b7280' },
  langTextActive: { color: '#fff' },

  infoCard: {
    backgroundColor: '#fef2f2', borderRadius: 12, padding: 16,
    marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#991b1b',
  },
  infoRow:   { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  infoText:  { fontSize: 14, color: '#374151', flex: 1, lineHeight: 20 },

  countdownCard: {
    backgroundColor: '#991b1b', borderRadius: 16, padding: 20,
    marginBottom: 24, alignItems: 'center',
  },
  countdownLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 0.5 },
  countdownRow:   { flexDirection: 'row', alignItems: 'center', gap: 4 },
  unit:           { alignItems: 'center', minWidth: 56 },
  unitValue:      { color: '#fff', fontSize: 36, fontWeight: '800', lineHeight: 40 },
  unitLabel:      { color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 2, textTransform: 'uppercase' },
  colon:          { color: 'rgba(255,255,255,0.6)', fontSize: 32, fontWeight: '300', marginBottom: 14 },

  btnPrimary: {
    backgroundColor: '#991b1b', borderRadius: 12, paddingVertical: 14,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
    marginBottom: 12,
  },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  btnSecondary: {
    borderWidth: 2, borderColor: '#991b1b', borderRadius: 12, paddingVertical: 13,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
  },
  btnSecondaryText: { color: '#991b1b', fontSize: 16, fontWeight: '700' },
});
