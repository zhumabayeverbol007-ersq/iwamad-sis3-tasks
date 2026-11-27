export type Task = {
  id: string;
  title: string;
  notes?: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
};

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Review Week 8 materials',
    notes: 'React Native basics and components',
    done: false,
    priority: 'high',
  },
  {
    id: '2',
    title: 'Start SIS 3 project',
    notes: 'Configure Expo Router and screens',
    done: false,
    priority: 'high',
  },
  {
    id: '3',
    title: 'Create design mockups',
    notes: 'Colors and spacing for the task list',
    done: true,
    priority: 'medium',
  },
];