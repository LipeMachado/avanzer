import { Palette } from '@/constants/theme';
import { Check } from 'lucide-react-native';
import React, { useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  id: string;
  name: string;
  completed: boolean;
  onToggle: (id: string) => void;
};

export default function ActivityItem({ id, name, completed, onToggle }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.9, duration: 90, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
    onToggle(id);
  };

  return (
    <Pressable onPress={handlePress} style={styles.container} android_ripple={{ color: 'rgba(255,255,255,0.06)' }}>
      <Text style={[styles.name, completed && styles.completed]} numberOfLines={1}>
        {name}
      </Text>
      <Animated.View style={[styles.checkWrapper, completed && styles.checkWrapperCompleted, { transform: [{ scale }] }]}>
        {completed ? <Check size={16} color={Palette.white} /> : null}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: Palette.primaryBackground,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  name: {
    flex: 1,
    color: Palette.white,
    fontSize: 16,
    fontWeight: '700',
  },
  completed: {
    opacity: 0.8,
    textDecorationLine: 'line-through',
  },
  checkWrapper: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Palette.gray,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.transparent,
  },
  checkWrapperCompleted: {
    backgroundColor: Palette.primaryGreen,
    borderColor: Palette.primaryGreen,
  },
});
