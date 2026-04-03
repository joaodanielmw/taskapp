import React from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useTasks } from './hooks/useTasks';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import EmptyState from './components/EmptyState';

export default function App() {
  const { tasks, addTask, removeTask, toggleTask } = useTasks();

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Header total={tasks.length} done={doneCount} />
        <TaskInput onAdd={addTask} />
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0f0f14',
  },
  container: {
    flex: 1,
    backgroundColor: '#0f0f14',
  },
});
