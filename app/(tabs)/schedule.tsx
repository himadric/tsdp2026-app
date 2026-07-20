import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/src/context/LanguageContext';
import { translations } from '@/src/data/translations';
import { scheduleDays } from '@/src/data/schedule';

const RED = '#991b1b';

export default function ScheduleScreen() {
  const { lang } = useLanguage();
  const t = translations.schedule;
  const [activeDay, setActiveDay] = useState(scheduleDays[0].id);

  const day = scheduleDays.find((d) => d.id === activeDay)!;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Page header */}
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>{t.title[lang]}</Text>
        <Text style={styles.pageSubtitle}>{t.subtitle[lang]}</Text>
      </View>

      {/* Day tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={styles.tabsContainer}>
        {scheduleDays.map((d) => (
          <TouchableOpacity
            key={d.id}
            onPress={() => setActiveDay(d.id)}
            style={[styles.tab, activeDay === d.id && styles.tabActive]}
          >
            <Text style={[styles.tabDate, activeDay === d.id && styles.tabDateActive]}>{d.date}</Text>
            <Text style={[styles.tabLabel, activeDay === d.id && styles.tabLabelActive]}>{d.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Events list */}
      <FlatList
        data={day.items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.eventRow}>
            {/* Timeline */}
            <View style={styles.timeline}>
              <View style={[styles.timelineDot, index === 0 && styles.timelineDotFirst]} />
              {index < day.items.length - 1 && <View style={styles.timelineLine} />}
            </View>

            {/* Card */}
            <View style={styles.eventCard}>
              <View style={styles.eventTimeRow}>
                <Ionicons name="time-outline" size={13} color={RED} />
                <Text style={styles.eventTime}>{item.time}</Text>
              </View>
              <Text style={styles.eventTitle}>{item.title}</Text>
              <Text style={styles.eventDesc}>{item.description}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },

  pageHeader: {
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: '#f3f4f6',
  },
  pageTitle:    { fontSize: 22, fontWeight: '800', color: '#111827' },
  pageSubtitle: { fontSize: 13, color: '#6b7280', marginTop: 2 },

  tabsScroll:     { maxHeight: 72, flexGrow: 0 },
  tabsContainer:  { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  tab: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 10, backgroundColor: '#f9fafb',
    borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center',
  },
  tabActive:      { backgroundColor: RED, borderColor: RED },
  tabDate:        { fontSize: 11, fontWeight: '700', color: '#6b7280' },
  tabDateActive:  { color: 'rgba(255,255,255,0.8)' },
  tabLabel:       { fontSize: 12, fontWeight: '600', color: '#374151', marginTop: 2 },
  tabLabelActive: { color: '#fff' },

  listContent: { padding: 20, paddingBottom: 40 },

  eventRow: { flexDirection: 'row', gap: 12, marginBottom: 4 },

  timeline:         { alignItems: 'center', width: 16, paddingTop: 4 },
  timelineDot:      { width: 10, height: 10, borderRadius: 5, backgroundColor: RED, marginTop: 2 },
  timelineDotFirst: { backgroundColor: '#7f1d1d' },
  timelineLine:     { width: 2, flex: 1, backgroundColor: '#fca5a5', marginTop: 4, minHeight: 20 },

  eventCard: {
    flex: 1, backgroundColor: '#fef2f2', borderRadius: 12,
    padding: 14, marginBottom: 12, borderLeftWidth: 3, borderLeftColor: RED,
  },
  eventTimeRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  eventTime:    { fontSize: 12, fontWeight: '700', color: RED },
  eventTitle:   { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 4 },
  eventDesc:    { fontSize: 13, color: '#4b5563', lineHeight: 19 },
});
