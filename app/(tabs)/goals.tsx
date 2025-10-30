import { Palette } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GoalsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Metas</Text>
        <Text style={styles.subtitle}>Defina e acompanhe suas metas semanais aqui.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.primaryBackground,
  },
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  title: {
    color: Palette.white,
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 14,
  },
});


