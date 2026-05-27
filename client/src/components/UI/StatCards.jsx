import { CheckCircle2, Clock, Inbox, Layers } from 'lucide-react';

export default function StatCards({ stats }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: stats.total || 0,
      icon: Layers,
      colorClass: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/50',
    },
    {
      label: 'Pending Tasks',
      value: stats.pending || 0,
      icon: Inbox,
      colorClass: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/50',
    },
    {
      label: 'In Progress',
      value: stats.inProgress || 0,
      icon: Clock,
      colorClass: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20 border-sky-100 dark:border-sky-900/50',
    },
    {
      label: 'Completed Tasks',
      value: stats.completed || 0,
      icon: CheckCircle2,
      colorClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/50',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
          >
            <div className={`p-3 rounded-xl border ${card.colorClass} transition-transform duration-300 group-hover:scale-105`}>
              <Icon className="h-5 w-5 md:h-6 md:w-6" />
            </div>
            <div>
              <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {card.label}
              </p>
              <h4 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                {card.value}
              </h4>
            </div>
          </div>
        );
      })}
    </div>
  );
}
