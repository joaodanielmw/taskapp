import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HeaderProps {
  total: number;
  done: number;
}

export default function Header({ total, done }: HeaderProps) {
  const pending = total - done;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>minhas tarefas</Text>
      <View style={styles.statsRow}>
        <StatBadge value={total} label="total" />
        <View style={styles.divider} />
        <StatBadge value={done} label="concluídas" valueColor="#7cfc7c" />
        <View style={styles.divider} />
        <StatBadge value={pending} label="pendentes" valueColor="#fc9c5c" />
      </View>
    </View>
  );
}

interface StatBadgeProps {
  value: number;
  label: string;
  valueColor?: string;
}

function StatBadge({ value, label, valueColor }: StatBadgeProps) {
  return (
    <View style={styles.badge}>
      <Text style={[styles.badgeNumber, valueColor ? { color: valueColor } : null]}>
        {value}
      </Text>
      <Text style={styles.badgeLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1e1e2e',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#e8e8f0',
    letterSpacing: -1,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  badge: {
    alignItems: 'center',
  },
  badgeNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e8e8f0',
  },
  badgeLabel: {
    fontSize: 11,
    color: '#5a5a72',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: '#2a2a3e',
  },
});
