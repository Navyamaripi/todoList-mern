import { Calendar, Edit, Hash, Trash2 } from 'lucide-react';
import { getDueDateStatus } from '../../utils/helpers';
import Badge from '../UI/Badge';

export default function TaskCard({ task, onEdit, onDelete, draggable, onDragStart }) {
  const dateStatus = getDueDateStatus(task.dueDate);

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className={`glass-card p-5 rounded-2xl cursor-grab active:cursor-grabbing border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group ${
        draggable ? 'hover:border-primary-300 dark:hover:border-primary-800' : ''
      }`}
    >
      {/* Header Info */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <Badge variant="priority" value={task.priority} />
        
        {/* Actions panel */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            title="Edit Task"
          >
            <Edit className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task._id);
            }}
            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
            title="Delete Task"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Title & Description */}
      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-1 leading-snug mb-1 font-heading">
        {task.title}
      </h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
        {task.description || 'No description provided.'}
      </p>

      {/* Tags row */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {task.tags.map((tag, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-0.5 text-[10px] font-semibold py-0.5 px-2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/40 dark:border-slate-700/40"
            >
              <Hash className="h-2.5 w-2.5" />
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Due date status */}
      <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 pt-3">
        <div className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md font-medium border ${dateStatus.colorClass}`}>
          <Calendar className="h-3 w-3" />
          <span>{dateStatus.text}</span>
        </div>
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
          {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
      </div>
    </div>
  );
}
