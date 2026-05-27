import { useEffect, useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import Navbar from '../components/Layout/Navbar';
import Sidebar from '../components/Layout/Sidebar';
import TaskList from '../components/Tasks/TaskList';
import KanbanBoard from '../components/Tasks/KanbanBoard';
import TaskForm from '../components/Tasks/TaskForm';
import StatCards from '../components/UI/StatCards';
import Modal from '../components/UI/Modal';
import { Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';

export default function Dashboard() {
  const { tasks, fetchTasks, filters, setFilters, deleteTask } = useTasks();
  const [view, setView] = useState('list'); // 'list' | 'kanban'
  const [showForm, setShowForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [searchLocal, setSearchLocal] = useState(filters.search);

  // Sync tasks on filter updates
  useEffect(() => {
    fetchTasks();
  }, [filters, fetchTasks]);

  // Debounced search input (300ms)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setFilters(prev => ({ ...prev, search: searchLocal, page: 1 }));
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchLocal, setFilters]);

  // Calculate statistics from loaded tasks
  const stats = {
    total:     tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress:tasks.filter(t => t.status === 'in-progress').length,
    pending:   tasks.filter(t => t.status === 'pending').length,
  };

  const handleEdit = (task) => {
    setTaskToEdit(task);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setTaskToEdit(null);
  };

  const handleOpenForm = () => {
    setTaskToEdit(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950/50 transition-colors duration-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Grid */}
        <StatCards stats={stats} />

        {/* Dashboard Content split */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <Sidebar onOpenForm={handleOpenForm} />

          {/* Main Workspace */}
          <div className="flex-grow flex flex-col gap-6">
            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm">
              {/* Search */}
              <div className="relative w-full sm:max-w-xs">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchLocal}
                  onChange={e => setSearchLocal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>

              {/* View Toggle & Sort Selection */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                {/* Sort selection */}
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-slate-400 dark:text-slate-500 hidden sm:block" />
                  <select
                    value={filters.sort}
                    onChange={e => setFilters(prev => ({ ...prev, sort: e.target.value, page: 1 }))}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-3 text-xs md:text-sm text-slate-700 dark:text-slate-300 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all cursor-pointer font-semibold"
                  >
                    <option value="-createdAt">Newest First</option>
                    <option value="createdAt">Oldest First</option>
                    <option value="dueDate">Due Soonest</option>
                    <option value="-priority">High Priority First</option>
                  </select>
                </div>

                {/* Grid vs List pills toggle */}
                <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 rounded-xl">
                  <button
                    onClick={() => setView('list')}
                    className={`p-1.5 rounded-lg transition-all ${
                      view === 'list'
                        ? 'bg-white dark:bg-slate-900 text-primary-500 dark:text-primary-400 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                    title="List View"
                  >
                    <List className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setView('kanban')}
                    className={`p-1.5 rounded-lg transition-all ${
                      view === 'kanban'
                        ? 'bg-white dark:bg-slate-900 text-primary-500 dark:text-primary-400 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                    title="Kanban Board"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content view loading checks */}
            {view === 'list' ? (
              <TaskList onEdit={handleEdit} onDelete={handleDelete} />
            ) : (
              <KanbanBoard onEdit={handleEdit} onDelete={handleDelete} />
            )}
          </div>
        </div>
      </main>

      {/* Task Creation & Editing Modal overlay */}
      <Modal
        isOpen={showForm}
        onClose={handleCloseForm}
        title={taskToEdit ? 'Edit Task Settings' : 'Create New Task'}
      >
        <TaskForm taskToEdit={taskToEdit} onClose={handleCloseForm} />
      </Modal>
    </div>
  );
}
