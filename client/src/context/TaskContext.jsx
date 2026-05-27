import { createContext, useContext, useState, useCallback } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks]   = useState([]);
  const [meta, setMeta]     = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '', sort: '-createdAt', page: 1 });

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const query = { ...filters, ...params };
      const cleanedQuery = {};
      Object.keys(query).forEach(key => {
        if (query[key] !== '') {
          cleanedQuery[key] = query[key];
        }
      });
      const { data } = await api.get('/tasks', { params: cleanedQuery });
      setTasks(data.tasks);
      setMeta({ total: data.total, page: data.page, pages: data.pages });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createTask = async (payload) => {
    try {
      const { data } = await api.post('/tasks', payload);
      toast.success('Task created successfully!');
      await fetchTasks();
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
      throw error;
    }
  };

  const updateTask = async (id, payload) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, payload);
      toast.success('Task updated successfully!');
      setTasks(prev => prev.map(t => t._id === id ? data : t));
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
      throw error;
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.patch(`/tasks/${id}/status`, { status });
      toast.success(`Moved task to ${status}!`);
      setTasks(prev => prev.map(t => t._id === id ? data : t));
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task status');
      throw error;
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted successfully');
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
      throw error;
    }
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      meta,
      loading,
      filters,
      setFilters,
      fetchTasks,
      createTask,
      updateTask,
      updateStatus,
      deleteTask
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
export default TaskContext;
