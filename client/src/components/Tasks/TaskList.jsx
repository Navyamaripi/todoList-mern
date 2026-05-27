import { ArrowLeft, ArrowRight, ClipboardList } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import Spinner from '../UI/Spinner';
import TaskCard from './TaskCard';

export default function TaskList({ onEdit, onDelete }) {
  const { tasks, meta, loading, setFilters } = useTasks();

  const handlePrevPage = () => {
    if (meta.page > 1) {
      setFilters(prev => ({ ...prev, page: meta.page - 1 }));
    }
  };

  const handleNextPage = () => {
    if (meta.page < meta.pages) {
      setFilters(prev => ({ ...prev, page: meta.page + 1 }));
    }
  };

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm">
        <div className="p-4 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 mb-4">
          <ClipboardList className="h-10 w-10" />
        </div>
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-heading">
          No tasks found
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
          Try expanding your filters or create a new task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map(task => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Pagination Footer */}
      {meta.pages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-6 mt-4">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Showing page <span className="text-slate-800 dark:text-slate-200">{meta.page}</span> of{' '}
            <span className="text-slate-800 dark:text-slate-200">{meta.pages}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={meta.page === 1}
              className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-655 dark:text-slate-400 disabled:opacity-40 disabled:pointer-events-none hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextPage}
              disabled={meta.page === meta.pages}
              className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-655 dark:text-slate-400 disabled:opacity-40 disabled:pointer-events-none hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
