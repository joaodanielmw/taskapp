import React from 'react';
import { FlatList, View, Text, StyleSheet, ListRenderItemInfo } from 'react-native';
import { Task } from '../types/Task';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

type SectionLabel = { type: 'label'; id: string; label: string; count: number };
type SectionTask = { type: 'task'; id: string; task: Task };
type SectionItem = SectionLabel | SectionTask;

export default function TaskList({ tasks, onToggle, onRemove }: TaskListProps) {
  const pending = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);

  const sections: SectionItem[] = [
    ...(pending.length > 0
      ? [{ type: 'label' as const, id: 'label-pending', label: 'Pendentes', count: pending.length }]
      : []),
    ...pending.map<SectionTask>(t => ({ type: 'task', id: t.id, task: t })),
    ...(done.length > 0
      ? [{ type: 'label' as const, id: 'label-done', label: 'Concluídas', count: done.length }]
      : []),
    ...done.map<SectionTask>(t => ({ type: 'task', id: t.id, task: t })),
  ];

  function renderItem({ item }: ListRenderItemInfo<SectionItem>) {
    if (item.type === 'label') {
      return (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>{item.label}</Text>
          <View style={styles.sectionCount}>
            <Text style={styles.sectionCountText}>{item.count}</Text>
          </View>
        </View>
      );
    }
    return <TaskItem task={item.task} onToggle={onToggle} onRemove={onRemove} />;
  }

  return (
    <FlatList<SectionItem>
      data={sections}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 8,
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
  },
  sectionLabel: {
    fontSize: 12,
    color: '#5a5a72',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionCount: {
    backgroundColor: '#22223a',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 1,
  },
  sectionCountText: {
    fontSize: 11,
    color: '#8888aa',
    fontWeight: '600',
  },
});
