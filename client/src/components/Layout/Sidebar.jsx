import { ListTodo, Plus, Sparkles, TrendingUp } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';

export default function Sidebar({ onOpenForm }) {
  const { filters, setFilters } = useTasks();

  const statuses = [
    { key: '', label: 'All Tasks' },
    { key: 'pending', label: 'Pending' },
    { key: 'in-progress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
  ];

  const priorities = [
    { key: '', label: 'All Priorities' },
    { key: 'high', label: 'High' },
    { key: 'medium', label: 'Medium' },
    { key: 'low', label: 'Low' },
  ];

  return (
    <aside className="w-full md:w-64 flex-shrink-0 flex flex-col gap-6 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm h-fit">
      {/* Create Task Action */}
      <button
        onClick={onOpenForm}
        className="primary-gradient flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary-500/20 active:scale-95 transition-all duration-200"
      >
        <Plus className="h-4 w-4" />
        <span>Create Task</span>
      </button>

      {/* Status Presets */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <ListTodo className="h-3.5 w-3.5" />
          <span>Task Status</span>
        </h4>
        <div className="flex flex-col gap-1">
          {statuses.map(item => (
            <button
              key={item.key}
              onClick={() => setFilters(prev => ({ ...prev, status: item.key, page: 1 }))}
              className={`text-left text-sm font-semibold py-2 px-3 rounded-xl transition-all duration-200 border ${
                filters.status === item.key
                  ? 'bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 border-primary-200/50 dark:border-primary-900/50'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Priority Presets */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Priority Level</span>
        </h4>
        <div className="flex flex-col gap-1">
          {priorities.map(item => (
            <button
              key={item.key}
              onClick={() => setFilters(prev => ({ ...prev, priority: item.key, page: 1 }))}
              className={`text-left text-sm font-semibold py-2 px-3 rounded-xl transition-all duration-200 border ${
                filters.priority === item.key
                  ? 'bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 border-primary-200/50 dark:border-primary-900/50'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Premium Info Panel */}
      <div className="mt-2 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/30 bg-indigo-50/20 dark:bg-indigo-950/5 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Pro Productivity</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          Utilize due dates, tag labels, and status boards to systematically conquer your project goals.
        </p>
      </div>
    </aside>
  );
}
