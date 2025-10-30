import React from 'react';
import { StyleSheet, View } from 'react-native';
import ActivityItem from './activity-item';

type Activity = {
  id: string;
  name: string;
  completed: boolean;
  repeat?: 'daily' | 'custom' | 'none';
  daysOfWeek?: number[]; // 0=Dom ... 6=Sáb
};

type Props = {
  dayIndex: number;
  activities: Activity[];
  onToggle: (dayIndex: number, id: string) => void;
};

export default function ActivityList({ dayIndex, activities, onToggle }: Props) {
  return (
    <View style={styles.container}>
      {activities.map((a, idx) => (
        <ActivityItem
          key={`${a.id}-${idx}`}
          id={a.id}
          name={a.name}
          completed={a.completed}
          onToggle={(id) => onToggle(dayIndex, id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 8,
    paddingBottom: 20,
  },
});
