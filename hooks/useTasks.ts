import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';

const STORAGE_KEY = '@taskapp:tasks';

interface UseTasksReturn {
  tasks: Task[];
  addTask: (text: string) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;
  isLoading: boolean;
}

async function loadTasksFromStorage(): Promise<Task[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Task[];
    // Restore Date objects serialized as strings
    return parsed.map(task => ({ ...task, createdAt: new Date(task.createdAt) }));
  } catch {
    return [];
  }
}

async function saveTasksToStorage(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Fail silently — tasks still work in-memory
  }
}

export function useTasks(): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load persisted tasks on first mount
  useEffect(() => {
    loadTasksFromStorage().then(saved => {
      setTasks(saved);
      setIsLoading(false);
    });
  }, []);

  // Persist tasks whenever the list changes (skip during initial load)
  useEffect(() => {
    if (!isLoading) {
      saveTasksToStorage(tasks);
    }
  }, [tasks, isLoading]);

  const addTask = useCallback((text: string): void => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTask: Task = {
      id: Date.now().toString(),
      text: trimmed,
      done: false,
      createdAt: new Date(),
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const removeTask = useCallback((id: string): void => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleTask = useCallback((id: string): void => {
    setTasks(prev =>
      prev.map(task => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }, []);

  return { tasks, addTask, removeTask, toggleTask, isLoading };
}