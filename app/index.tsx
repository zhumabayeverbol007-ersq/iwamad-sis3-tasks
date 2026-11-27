import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeOut, Layout } from 'react-native-reanimated';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTasks } from '../src/context/TasksContext';
import { Task } from '../src/data/tasks';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();

  const renderRightActions = (id: string) => (
    <Pressable
      style={({ pressed }) => [
        styles.deleteAction,
        pressed && styles.buttonPressed,
      ]}
      onPress={() => deleteTask(id)}
    >
      <Text style={styles.deleteActionText}>Delete</Text>
    </Pressable>
  );

  const renderItem = ({ item }: { item: Task }) => (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={Layout}>
      <Swipeable
        renderRightActions={() => renderRightActions(item.id)}
        rightThreshold={40}
      >
        <Pressable
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          onPress={() => router.push(`/tasks/${item.id}`)}
        >
          <Text style={styles.rowTitle}>{item.title}</Text>
          <Text style={styles.rowHint}>Swipe left to delete</Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );

  if (tasks.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No tasks yet</Text>
        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/new-task')}
        >
          <Text style={styles.addButtonText}>+ New Task</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && styles.buttonPressed]}
        onPress={() => router.push('/new-task')}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  listContent: { padding: 16 },
  row: {
    backgroundColor: '#fff',
    padding: 16,
    minHeight: 44,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  rowPressed: { backgroundColor: '#e8e8e8' },
  rowTitle: { fontSize: 16, fontWeight: '500' },
  rowHint: { fontSize: 12, color: '#888', marginTop: 4 },
  deleteAction: {
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    minHeight: 44,
    borderRadius: 8,
    marginBottom: 8,
  },
  deleteActionText: { color: '#fff', fontWeight: '600' },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: { fontSize: 16, color: '#666', marginBottom: 16 },
  addButton: {
    backgroundColor: '#007aff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    minHeight: 44,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  buttonPressed: { opacity: 0.7 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    minHeight: 44,
    borderRadius: 28,
    backgroundColor: '#007aff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  fabText: { color: '#fff', fontSize: 28, lineHeight: 32 },
});