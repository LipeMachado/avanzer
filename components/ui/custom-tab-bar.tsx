import { Palette } from '@/constants/theme';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Home, Target, User } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name as never);
          }
        };

        const color = isFocused ? Palette.primaryGreen : Palette.black;

        const icon = (() => {
          if (route.name === 'index') return <Home color={color} size={28} />;
          if (route.name === 'goals') return <Target color={color} size={28} />;
          return <User color={color} size={28} />;
        })();

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.item} accessibilityRole="button">
            <View style={styles.iconWrapper}>{icon}</View>
            <View style={[styles.indicator, isFocused && styles.indicatorActive]} />
          </Pressable>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#e5e5e5',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 5,
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconWrapper: {
    height: 30,
    justifyContent: 'center',
  },
  indicator: {
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  indicatorActive: {
    backgroundColor: Palette.primaryGreen,
  },
});


