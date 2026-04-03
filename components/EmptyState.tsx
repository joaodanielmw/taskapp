import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>adicione sua primeira tarefa acima</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
    gap: 8,
  },
  title: {
    fontSize: 18,
    color: '#3a3a5a',
    fontWeight: '700',
    letterSpacing: -0.3,
  },
});
