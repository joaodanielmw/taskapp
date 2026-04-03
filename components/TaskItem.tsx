import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onRemove }: TaskItemProps) {
  return (
    <View style={[styles.container, task.done && styles.containerDone]}>
      <TouchableOpacity
        style={[styles.checkbox, task.done && styles.checkboxDone]}
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        {task.done && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <TouchableOpacity style={styles.textArea} onPress={() => onToggle(task.id)} activeOpacity={0.8}>
        <Text style={[styles.text, task.done && styles.textDone]} numberOfLines={3}>
          {task.text}
        </Text>
        {task.done && <Text style={styles.doneLabel}>concluída</Text>}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => onRemove(task.id)}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.removeIcon}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181f',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginHorizontal: 24,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#22223a',
    gap: 12,
  },
  containerDone: {
    borderColor: '#2a3a2a',
    backgroundColor: '#141a14',
    opacity: 0.85,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#3a3a5a',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  checkboxDone: {
    backgroundColor: '#7cfc7c',
    borderColor: '#7cfc7c',
  },
  checkmark: {
    fontSize: 14,
    color: '#0f1a0f',
    fontWeight: '800',
    lineHeight: 16,
  },
  textArea: {
    flex: 1,
  },
  text: {
    fontSize: 15,
    color: '#d0d0e8',
    lineHeight: 21,
    fontWeight: '500',
  },
  textDone: {
    textDecorationLine: 'line-through',
    color: '#4a5a4a',
  },
  doneLabel: {
    fontSize: 11,
    color: '#4a8a4a',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 3,
  },
  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#2a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  removeIcon: {
    fontSize: 12,
    color: '#8a4a4a',
    fontWeight: '700',
  },
});
