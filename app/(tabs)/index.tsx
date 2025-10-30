import { Palette } from '@/constants/theme';
import { Bell, ChevronLeft, ChevronRight } from 'lucide-react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActivityList from '../../components/activity-list';

type Activity = {
  id: string;
  name: string;
  completed: boolean;
  // Recorrência: 'daily' (todos os dias), 'custom' (dias específicos) ou 'none'
  repeat?: 'daily' | 'custom' | 'none';
  // Dias da semana quando repeat = 'custom' (1=Dom ... 7=Sáb)
  daysOfWeek?: number[];
};

const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const fullDays = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const shortMonths = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const months = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

export default function HomeScreen() {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(new Date().getDay());
  const [currentMonth, setCurrentMonth] = useState<number>(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());
  const [currentWeekOffset, setCurrentWeekOffset] = useState<number>(0);

  const weeklyGoalsTotal = 7;

  const [activitiesState, setActivitiesState] = useState<Record<string, Activity[]>>({});

  const getDateKey = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const weeklyCompleted = useMemo(() => {
    return Object.values(activitiesState).flat().filter((a) => a.completed).length;
  }, [activitiesState]);

  const nextWeek = () => {
    runDayChangeAnim(1);
    setCurrentWeekOffset((prev) => prev + 7);
  };

  const prevWeek = () => {
    runDayChangeAnim(-1);
    setCurrentWeekOffset((prev) => prev - 7);
  };

  const toggleCompleted = (_dayIndex: number, id: string) => {
    const selectedDate = getSelectedDate();
    if (!selectedDate) return;
    const dateKey = getDateKey(selectedDate);
    setActivitiesState((prev) => {
      const list = prev[dateKey] ?? [];
      const updated = list.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a));
      return { ...prev, [dateKey]: updated };
    });
  };

  const getWeekDates = () => {
    const dates = [];
    const systemDate = new Date();
    const referenceDate = new Date(systemDate.getFullYear(), systemDate.getMonth(), systemDate.getDate());
    const weekStart = new Date(referenceDate);
    weekStart.setDate(referenceDate.getDate() + currentWeekOffset);

    const firstDayOfWeek = weekStart.getDay();
    const startDate = new Date(weekStart);
    startDate.setDate(weekStart.getDate() - firstDayOfWeek);

    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push({
        date: date.getDate(),
        dayOfWeek: date.getDay(),
        fullDate: date,
        month: date.getMonth(),
        year: date.getFullYear(),
      });
    }
    return dates;
  };

  const weekDates = useMemo(() => getWeekDates(), [currentWeekOffset]);

  const getSelectedDate = (): Date | null => {
    if (weekDates.length === 0) return null;
    const selectedDateItem = weekDates.find(item => item.dayOfWeek === selectedDayIndex);
    return selectedDateItem ? selectedDateItem.fullDate : null;
  };

  const todayActivities = useMemo(() => {
    const selectedDate = getSelectedDate();
    if (!selectedDate) return [];
    const dateKey = getDateKey(selectedDate);
    return activitiesState[dateKey] ?? [];
  }, [selectedDayIndex, currentWeekOffset, activitiesState]);

  useEffect(() => {
    if (!weekDates || weekDates.length === 0) return;
    setActivitiesState((prev) => {
      if (Object.keys(prev).length > 0) return prev;
      const templates: Activity[] = [
        { id: 'wake-7', name: 'Acordar às 7h', completed: false, repeat: 'daily' },
        { id: 'no-sugar', name: 'Evitar açúcar adicionado', completed: false, repeat: 'daily' },
        { id: 'plan-day', name: 'Planejar o dia', completed: false, repeat: 'custom', daysOfWeek: [2, 3, 4, 5, 6] },
        { id: 'workout-30', name: 'Treinar 30 min', completed: false, repeat: 'custom', daysOfWeek: [2, 4, 6] },
        { id: 'call-parents', name: 'Ligar para os pais', completed: false, repeat: 'custom', daysOfWeek: [1] },
      ];

      const seeded: Record<string, Activity[]> = {};
      weekDates.forEach((wd) => {
        const key = getDateKey(wd.fullDate);
        const day = wd.dayOfWeek + 1;
        const itemsForDay = templates.filter((t) => {
          if (t.repeat === 'daily') return true;
          if (t.repeat === 'custom') return (t.daysOfWeek ?? []).includes(day);
          return false;
        });
        if (itemsForDay.length > 0) {
          seeded[key] = itemsForDay;
        }
      });

      return seeded;
    });
  }, [weekDates]);

  useEffect(() => {
    if (weekDates.length > 0) {
      const monthCount: Record<string, number> = {};

      weekDates.forEach(date => {
        const key = `${date.year}-${date.month}`;
        monthCount[key] = (monthCount[key] || 0) + 1;
      });

      let maxCount = 0;
      let allKeys: string[] = [];

      Object.entries(monthCount).forEach(([key, count]) => {
        if (count > maxCount) {
          maxCount = count;
          allKeys = [key];
        } else if (count === maxCount) {
          allKeys.push(key);
        }
      });

      let dominantMonthKey = '';
      if (allKeys.length > 1) {
        allKeys.sort();
        dominantMonthKey = allKeys[allKeys.length - 1];
      } else if (allKeys.length === 1) {
        dominantMonthKey = allKeys[0];
      }

      if (dominantMonthKey) {
        const [year, month] = dominantMonthKey.split('-').map(Number);
        setCurrentMonth(month);
        setCurrentYear(year);
      }
    }
  }, [weekDates]);
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const listOpacity = useRef(new Animated.Value(1)).current;
  const listTranslateX = useRef(new Animated.Value(0)).current;
  const numberScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(headerOpacity, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [headerOpacity]);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(numberScale, { toValue: 1.08, duration: 120, useNativeDriver: true }),
      Animated.spring(numberScale, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  }, [weeklyCompleted, numberScale]);

  const runDayChangeAnim = (dir: 1 | -1) => {
    const width = Math.min(Dimensions.get('window').width, 420);
    listTranslateX.setValue(dir * 20);
    listOpacity.setValue(0);
    Animated.parallel([
      Animated.timing(listTranslateX, { toValue: 0, duration: 220, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(listOpacity, { toValue: 1, duration: 220, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]).start();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>

      <View style={styles.containerHome}>
        <View style={styles.containerHeaderCard}>
          <View style={styles.headerTopRow}>
            <Text style={styles.headerTextWelcome}>Hello, Sophia</Text>
            <Pressable style={styles.bellButton}>
              <Bell color="#0f172a" size={22} />
              <View style={styles.notificationDot} />
            </Pressable>
          </View>

          <Animated.View style={[styles.headerCard, { opacity: headerOpacity }]}>
            <View style={styles.headerRow}>
              <Animated.Text style={[styles.headerNumber, { transform: [{ scale: numberScale }] }]}>{weeklyCompleted}</Animated.Text>
              <Text style={styles.headerText}>{` de ${weeklyGoalsTotal} concluídas`}</Text>
            </View>
            <Text style={styles.headerSub}>Metas desta semana</Text>
          </Animated.View>

          <View>
            <View style={styles.monthSelector}>
              <Pressable onPress={prevWeek} style={styles.monthArrow}>
                <ChevronLeft color="#0f172a" size={20} />
              </Pressable>
              <View style={styles.monthPill}>
                <Text style={styles.monthText}>{shortMonths[currentMonth]} {currentYear}</Text>
              </View>
              <Pressable onPress={nextWeek} style={styles.monthArrow}>
                <ChevronRight color="#0f172a" size={20} />
              </Pressable>
            </View>
            <View style={styles.weekCalendar}>
              <View style={styles.weekDayNames}>
                {daysOfWeek.map((day, index) => (
                  <Text key={index} style={styles.weekDayName}>{day}</Text>
                ))}
              </View>
              <View style={styles.weekDates}>
                {weekDates.map((item, index) => (
                  <Pressable
                    key={index}
                    onPress={() => setSelectedDayIndex(item.dayOfWeek)}
                    style={[
                      styles.weekDateContainer,
                      selectedDayIndex === item.dayOfWeek && styles.weekDateContainerSelected
                    ]}
                  >
                    <Text style={[
                      styles.weekDateText,
                      selectedDayIndex === item.dayOfWeek && styles.weekDateTextSelected
                    ]}>
                      {item.date}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </View>

        <View style={styles.containerActivitiesCard}>
          <View style={styles.activitiesCard}>

            <View style={styles.activitiesHeaderRow}>
              <Text style={styles.activitiesTitle}>Metas para seu dia</Text>
            </View>

            <View style={styles.listWrapper}>
              <Animated.ScrollView style={[styles.scroll, { opacity: listOpacity, transform: [{ translateX: listTranslateX }] }]} contentContainerStyle={styles.scrollContent}>
                <ActivityList
                  dayIndex={selectedDayIndex}
                  activities={todayActivities}
                  onToggle={toggleCompleted}
                />
              </Animated.ScrollView>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  containerHome: {
    flex: 1,
    gap: 12,
  },
  containerHeaderCard: {
    paddingHorizontal: 20,
    paddingTop: 30,
    gap: 20,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  headerTextWelcome: {
    color: '#0f172a',
    fontSize: 28,
    fontWeight: '800',
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  containerActivitiesCard: {
    flex: 1,
    paddingTop: 12,
  },
  headerCard: {
    backgroundColor: '#1b1453',
    borderRadius: 20,
    minHeight: 110,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  headerText: {
    color: Palette.white,
    fontSize: 20,
    fontWeight: '700',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  headerNumber: {
    color: Palette.secondaryGreen,
    fontSize: 35,
    fontWeight: '600',
    lineHeight: 35,
  },
  headerSub: {
    marginTop: 6,
    color: Palette.gray,
    fontSize: 16,
    fontWeight: '600',
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  monthArrow: {
    padding: 6,
  },
  monthPill: {
    backgroundColor: Palette.secondaryGreen,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  monthText: {
    color: Palette.black,
    fontSize: 16,
    fontWeight: '700',
  },
  activitiesCard: {
    flex: 1,
    width: '100%',
    backgroundColor: Palette.transparent,
  },
  weekCalendar: {
    width: '100%',
    backgroundColor: Palette.transparent,
    paddingVertical: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  weekDayNames: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  weekDayName: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: Palette.black,
  },
  weekDates: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weekDateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 20,
    minHeight: 44,
    marginHorizontal: 2,
  },
  weekDateContainerSelected: {
    backgroundColor: Palette.secondaryGreen,
  },
  weekDateText: {
    fontSize: 18,
    fontWeight: '700',
    color: Palette.black,
  },
  weekDateTextSelected: {
    color: Palette.black,
  },
  activitiesHeaderRow: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  activitiesTitle: {
    color: '#111827',
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'left',
  },
  listWrapper: {
    flex: 1,
    backgroundColor: Palette.transparent,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 10,
  },
});
