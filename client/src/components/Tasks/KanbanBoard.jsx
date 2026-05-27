import { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import TaskCard from './TaskCard';

const COLUMNS = [
  {
    key: 'pending',
    label: 'Pending',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50',
    indicatorClass: 'bg-amber-500',
  },
  {
    key: 'in-progress',
    label: 'In Progress',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/20 dark:text-sky-400 dark:border-sky-900/50',
    indicatorClass: 'bg-sky-500',
  },
  {
    key: 'completed',
    label: 'Completed',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/50',
    indicatorClass: 'bg-emerald-500',
  },
];

export default function KanbanBoard({ onEdit, onDelete }) {
  const { tasks, updateStatus } = useTasks();
  const [activeColumn, setActiveColumn] = useState(null);

  const onDrop = (e, status) => {
    e.preventDefault();
    setActiveColumn(null);
    const id = e.dataTransfer.getData('taskId');
    if (id) {
      updateStatus(id, status);
    }
  };

  const handleDragOver = (e, colKey) => {
    e.preventDefault();
    setActiveColumn(colKey);
  };

  const handleDragLeave = () => {
    setActiveColumn(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {COLUMNS.map(col => {
        const columnTasks = tasks.filter(t => t.status === col.key);
        const isOver = activeColumn === col.key;

        return (
          <div
            key={col.key}
            onDragOver={(e) => handleDragOver(e, col.key)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => onDrop(e, col.key)}
            className={`flex flex-col rounded-2xl p-4 min-h-[450px] border transition-all duration-200 bg-white dark:bg-slate-900 shadow-sm ${
              isOver
                ? 'border-primary-400 bg-primary-50/10 dark:border-primary-800 dark:bg-primary-950/10 scale-[1.01]'
                : 'border-slate-200 dark:border-slate-800/80'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800/50">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${col.indicatorClass}`} />
                <h3 className="font-bold text-sm text-slate-855 dark:text-slate-200 font-heading">
                  {col.label}
                </h3>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${col.badgeClass}`}>
                {columnTasks.length}
              </span>
            </div>

            {/* Task Cards List */}
            <div className="flex flex-col gap-3 flex-grow overflow-y-auto max-h-[600px] pr-1">
              {columnTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl h-full min-h-[120px]">
                  <p className="text-xs font-semibold">Drag tasks here</p>
                </div>
              ) : (
                columnTasks.map(task => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('taskId', task._id)}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
