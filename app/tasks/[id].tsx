import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const numericId = Number(id);
  const { getTask, deleteTask } = useTasks();
  const task = getTask(String(numericId));

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>Task not found (id: {id})</Text>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Back to list</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: task.title }} />
      <View style={styles.container}>
        <Text style={styles.title}>{task.title}</Text>
        {task.notes ? <Text style={styles.notes}>{task.notes}</Text> : null}
        <Text style={styles.status}>
          Status: {task.done ? 'Done' : 'Open'}
        </Text>
        <Text style={styles.priority}>Priority: {task.priority}</Text>

        <Pressable
          style={({ pressed }) => [
            styles.deleteButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => {
            deleteTask(task.id);
            router.back();
          }}
        >
          <Text style={styles.deleteButtonText}>Delete Task</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  notes: { fontSize: 16, color: '#444', marginBottom: 16 },
  status: { fontSize: 14, color: '#666', marginBottom: 4 },
  priority: { fontSize: 14, color: '#666', marginBottom: 24 },
  notFound: { fontSize: 16, color: '#666', marginBottom: 16 },
  deleteButton: {
    backgroundColor: '#ff3b30',
    padding: 14,
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  backButton: {
    backgroundColor: '#007aff',
    padding: 14,
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  buttonPressed: { opacity: 0.7 },
});