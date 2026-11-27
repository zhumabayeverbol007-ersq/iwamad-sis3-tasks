import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Task, initialTasks } from '../data/tasks';

type TasksContextType = {
  tasks: Task[];
  addTask: (title: string, notes?: string) => void;
  deleteTask: (id: string) => void;
  getTask: (id: string) => Task | undefined;
};

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (title: string, notes?: string) => {
    const newTask: Task = {
      id: String(Date.now()),
      title,
      notes,
      done: false,
      priority: 'medium',
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const getTask = (id: string) => tasks.find((task) => task.id === id);

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask, getTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within TasksProvider');
  }
  return context;
}