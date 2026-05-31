import { useState, useEffect, useCallback } from 'react';
import { tasksApi } from '../api';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await tasksApi.getAll();
      setTasks(data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData) => {
    const { data } = await tasksApi.create(taskData);
    setTasks(prev => [data.task, ...prev]);
    return data.task;
  };

  const updateTask = async (id, taskData) => {
    const { data } = await tasksApi.update(id, taskData);
    setTasks(prev => prev.map(t => t._id === id ? data.task : t));
    return data.task;
  };

  const deleteTask = async (id) => {
    await tasksApi.delete(id);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const tasksByStage = {
    todo: tasks.filter(t => t.stage === 'todo'),
    inprogress: tasks.filter(t => t.stage === 'inprogress'),
    done: tasks.filter(t => t.stage === 'done')
  };

  return { tasks, tasksByStage, loading, error, fetchTasks, createTask, updateTask, deleteTask };
};
