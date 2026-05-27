import { useEffect, useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import { formatDateToInput } from '../../utils/helpers';
import Spinner from '../UI/Spinner';

export default function TaskForm({ taskToEdit, onClose }) {
  const { createTask, updateTask } = useTasks();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setStatus(taskToEdit.status || 'pending');
      setPriority(taskToEdit.priority || 'medium');
      setDueDate(taskToEdit.dueDate ? formatDateToInput(taskToEdit.dueDate) : '');
      setTagsInput(taskToEdit.tags ? taskToEdit.tags.join(', ') : '');
    }
  }, [taskToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    const tags = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag !== '');

    const payload = {
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      dueDate: dueDate || null,
      tags,
    };

    try {
      if (taskToEdit) {
        await updateTask(taskToEdit._id, payload);
      } else {
        await createTask(payload);
      }
      onClose();
    } catch (err) {
      // Context has handled user-facing toast alerts already
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Task Title <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          required
          placeholder="e.g., Design Landing Page"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-4 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Description
        </label>
        <textarea
          placeholder="Describe the tasks expectations..."
          rows={3}
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-4 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
        />
      </div>

      {/* Grid: Status & Priority */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Status
          </label>
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Priority
          </label>
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* Grid: Due Date & Tags */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Due Date
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-4 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Tags (comma-separated)
          </label>
          <input
            type="text"
            placeholder="e.g., web, sprint1, critical"
            value={tagsInput}
            onChange={e => setTagsInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-4 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>
      </div>

      {/* Form Buttons */}
      <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-850 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-slate-200 dark:border-slate-800 py-2.5 px-5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="primary-gradient flex items-center justify-center gap-2 rounded-xl py-2.5 px-6 text-sm font-semibold text-white hover:shadow-lg hover:shadow-primary-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all"
        >
          {loading ? <Spinner size="sm" color="white" /> : taskToEdit ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}
