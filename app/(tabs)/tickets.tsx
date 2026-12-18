import { LocalizedText as Text } from '@/src/i18n/LocalizedText';
import React, { useMemo, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text as NativeText, TouchableOpacity, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMemberStore } from '@/src/stores/useMemberStore';
import { SampleDataLabel } from '@/src/components/ui';
import { useLanguageStore } from '@/src/stores/useLanguageStore';
import { translateCopy } from '@/src/i18n/copy';

const dayMs = 86400000;
const formatDate = (date: Date, locale: string, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString(locale, options);
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
const monthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);

export default function Tickets() {
  const insets = useSafeAreaInsets();
  const language = useLanguageStore((state) => state.language);
  const locale = language === 'am' ? 'am-ET-u-ca-gregory' : 'en-US';
  const [selected, setSelected] = useState(new Date());
  const [draft, setDraft] = useState(new Date());
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [tab, setTab] = useState<'winners' | 'mine'>('winners');
  const tickets = useMemberStore((state) => state.tickets);
  const weekStart = useMemo(() => {
    const date = new Date(selected);
    date.setDate(date.getDate() - date.getDay());
    date.setHours(0, 0, 0, 0);
    return date;
  }, [selected]);
  const weekDates = Array.from({ length: 7 }, (_, index) => new Date(weekStart.getTime() + index * dayMs));
  const monthFirst = monthStart(draft);
  const offset = (monthFirst.getDay() + 6) % 7;
  const monthLength = new Date(draft.getFullYear(), draft.getMonth() + 1, 0).getDate();
  const calendarCells = Array.from({ length: Math.ceil((offset + monthLength) / 7) * 7 }, (_, index) => {
    const number = index - offset + 1;
    return number > 0 && number <= monthLength ? new Date(draft.getFullYear(), draft.getMonth(), number) : null;
  });
  const changeWeek = (direction: number) => setSelected(new Date(selected.getTime() + direction * 7 * dayMs));
  const openCalendar = () => { setDraft(selected); setCalendarVisible(true); };

  return <View style={[styles.page, { paddingTop: insets.top }]}>
    <View style={styles.header}>
      <View><Text style={styles.kicker}>Your cycle</Text><Text style={styles.title}>Tickets</Text></View>
      <View style={styles.dateTitle}>
        <Text style={styles.month}>{formatDate(selected, locale, { month: 'long', year: 'numeric' })}</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={translateCopy('Choose calendar date', language)} style={styles.calendarButton} onPress={openCalendar}><SymbolView name={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }} tintColor="#000000" size={22} /></TouchableOpacity>
      </View>
    </View>
    <View style={styles.week}><TouchableOpacity onPress={() => changeWeek(-1)} style={styles.arrow}><SymbolView name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }} tintColor="#000000" size={18} /></TouchableOpacity><Text style={styles.weekText}>{formatDate(weekStart, locale, { month: 'short', day: 'numeric' })} – {formatDate(weekDates[6], locale, { month: 'short', day: 'numeric' })}</Text><TouchableOpacity onPress={() => changeWeek(1)} style={styles.arrow}><SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor="#000000" size={18} /></TouchableOpacity></View>
    <View style={styles.days}>{weekDates.map((date) => <TouchableOpacity key={date.toISOString()} onPress={() => setSelected(date)} style={[styles.day, sameDay(date, selected) && styles.dayOn]}><Text style={styles.dayName}>{formatDate(date, locale, { weekday: 'short' }).slice(0, 1)}</Text><Text style={styles.dayNum}>{date.getDate()}</Text></TouchableOpacity>)}</View>
    <View style={styles.tabs}>{(['winners', 'mine'] as const).map((key) => <TouchableOpacity key={key} onPress={() => setTab(key)} style={[styles.tab, key === tab && styles.tabOn]}><Text style={styles.tabText}>{key === 'winners' ? 'Winner Tickets' : `Your Ticket${tickets.length ? ` (${tickets.length})` : ''}`}</Text></TouchableOpacity>)}</View>
    <View style={styles.notice}><SampleDataLabel /></View>
    <View style={styles.empty}><View style={styles.emptyIcon}><SymbolView name={{ ios: tab === 'winners' ? 'trophy' : 'ticket', android: tab === 'winners' ? 'emoji_events' : 'confirmation_number', web: tab === 'winners' ? 'emoji_events' : 'confirmation_number' }} tintColor="#000000" size={30} /></View><Text style={styles.emptyText}>{tab === 'winners' ? 'No winners for this date' : 'No tickets found'}</Text><Text style={styles.sub}>Ticket information is unavailable until the member service is connected.</Text></View>

    <Modal visible={calendarVisible} transparent animationType="fade" statusBarTranslucent onRequestClose={() => setCalendarVisible(false)}>
      <View style={styles.calendarBackdrop}>
        <View style={[styles.calendarPanel, { paddingTop: insets.top + 22, paddingBottom: Math.max(insets.bottom, 18) }]}>
          <NativeText style={styles.calendarYear}>{draft.getFullYear()}</NativeText>
          <NativeText style={styles.selectedDate}>{formatDate(draft, locale, { weekday: 'short', day: 'numeric', month: 'short' })}</NativeText>
          <View style={styles.calendarMonthRow}><TouchableOpacity accessibilityRole="button" accessibilityLabel={translateCopy('Previous month', language)} style={styles.monthArrow} onPress={() => setDraft(new Date(draft.getFullYear(), draft.getMonth() - 1, Math.min(draft.getDate(), new Date(draft.getFullYear(), draft.getMonth(), 0).getDate())))}><SymbolView name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }} tintColor="#FFFFFF" size={20} /></TouchableOpacity><NativeText style={styles.calendarMonth}>{formatDate(draft, locale, { month: 'long', year: 'numeric' })}</NativeText><TouchableOpacity accessibilityRole="button" accessibilityLabel={translateCopy('Next month', language)} style={styles.monthArrow} onPress={() => setDraft(new Date(draft.getFullYear(), draft.getMonth() + 1, Math.min(draft.getDate(), new Date(draft.getFullYear(), draft.getMonth() + 2, 0).getDate())))}><SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor="#FFFFFF" size={20} /></TouchableOpacity></View>
          <View style={styles.calendarGrid}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <NativeText style={styles.weekday} key={day}>{translateCopy(day, language)}</NativeText>)}{calendarCells.map((date, index) => date ? <TouchableOpacity key={date.toISOString()} style={[styles.calendarDay, sameDay(date, draft) && styles.calendarDaySelected]} onPress={() => setDraft(date)}><NativeText style={[styles.calendarDayText, sameDay(date, draft) && styles.calendarDayTextSelected]}>{date.getDate()}</NativeText></TouchableOpacity> : <View key={`blank-${index}`} style={styles.calendarDay} />)}</View>
          <View style={styles.calendarActions}><TouchableOpacity accessibilityRole="button" onPress={() => setCalendarVisible(false)}><NativeText style={styles.cancelText}>{translateCopy('CANCEL', language)}</NativeText></TouchableOpacity><TouchableOpacity accessibilityRole="button" onPress={() => { setSelected(draft); setCalendarVisible(false); }}><NativeText style={styles.okText}>{translateCopy('OK', language)}</NativeText></TouchableOpacity></View>
        </View>
      </View>
    </Modal>
  </View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: 17 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 15 },
  kicker: { fontSize: 13, color: '#000000' }, title: { fontSize: 25, fontWeight: '700', color: '#000000' },
  dateTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 }, month: { fontSize: 14, fontWeight: '700', color: '#000000' }, calendarButton: { padding: 9 },
  week: { marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F0E6C9', paddingVertical: 9 }, arrow: { padding: 7 }, weekText: { fontSize: 14, color: '#000000' },
  days: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 }, day: { height: 55, width: 40, alignItems: 'center', justifyContent: 'center', gap: 4, borderRadius: 14 }, dayOn: { backgroundColor: '#EAB308' }, dayName: { fontSize: 12, color: '#000000' }, dayNum: { fontSize: 15, color: '#000000', fontWeight: '700' },
  tabs: { flexDirection: 'row', backgroundColor: '#FFF3BF', padding: 3, borderRadius: 12 }, tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 9 }, tabOn: { backgroundColor: '#EAB308' }, tabText: { fontSize: 14, fontWeight: '700', color: '#000000' }, notice: { marginTop: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30, paddingBottom: 40 }, emptyIcon: { width: 64, height: 64, borderRadius: 35, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }, emptyText: { fontSize: 18, fontWeight: '700', color: '#000000' }, sub: { fontSize: 13, color: '#000000', textAlign: 'center', marginTop: 8, lineHeight: 19 },
  calendarBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center' }, calendarPanel: { flex: 1, backgroundColor: '#424242', paddingHorizontal: 26 }, calendarYear: { color: '#F1F1F1', fontSize: 22, fontWeight: '700' }, selectedDate: { color: '#FFFFFF', fontSize: 42, fontWeight: '700', marginTop: 6, marginBottom: 34 }, calendarMonthRow: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, monthArrow: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }, calendarMonth: { color: '#FFFFFF', fontSize: 19, fontWeight: '700' }, calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 14 }, weekday: { width: '14.28%', height: 45, textAlign: 'center', textAlignVertical: 'center', color: '#DDDDDD', fontSize: 15, fontWeight: '700' }, calendarDay: { width: '14.28%', height: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 28 }, calendarDaySelected: { backgroundColor: '#EAB308' }, calendarDayText: { color: '#FFFFFF', fontSize: 16 }, calendarDayTextSelected: { color: '#000000', fontWeight: '700' }, calendarActions: { marginTop: 'auto', flexDirection: 'row', justifyContent: 'flex-end', gap: 45, paddingHorizontal: 8, paddingTop: 26 }, cancelText: { color: '#FACC15', fontSize: 15, fontWeight: '700' }, okText: { color: '#FACC15', fontSize: 15, fontWeight: '700' },
});
