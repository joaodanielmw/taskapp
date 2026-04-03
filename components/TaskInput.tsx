import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';

interface TaskInputProps {
  onAdd: (text: string) => void;
}

export default function TaskInput({ onAdd }: TaskInputProps) {
  const [text, setText] = useState<string>('');

  function handleSubmit(): void {
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  }

  const isDisabled = !text.trim();

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="nova tarefa..."
        placeholderTextColor="#3a3a52"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
        maxLength={120}
      />
      <TouchableOpacity
        style={[styles.button, isDisabled && styles.buttonDisabled]}
        onPress={handleSubmit}
        activeOpacity={0.75}
        disabled={isDisabled}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#18181f',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#e8e8f0',
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#6c63ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#2a2a3e',
  },
  buttonText: {
    fontSize: 26,
    color: '#fff',
    lineHeight: 30,
    fontWeight: '300',
  },
});
