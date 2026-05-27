/**
 * Helper to determine due-date status (overdue, due today, or future)
 * @param {string|Date} dueDateStr - Task due date
 * @returns {object} status metrics with classes and labels
 */
export const getDueDateStatus = (dueDateStr) => {
  if (!dueDateStr) {
    return { overdue: false, dueToday: false, text: 'No due date', colorClass: 'text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700' };
  }
  
  const dueDate = new Date(dueDateStr);
  const today = new Date();
  
  // Normalize times to compare dates only
  const dDate = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());
  const tDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  
  const diffTime = dDate.getTime() - tDate.getTime();
  
  if (diffTime < 0) {
    return {
      overdue: true,
      dueToday: false,
      text: `Overdue — ${dDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`,
      colorClass: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 font-semibold'
    };
  } else if (diffTime === 0) {
    return {
      overdue: false,
      dueToday: true,
      text: 'Due Today',
      colorClass: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 font-semibold'
    };
  } else {
    return {
      overdue: false,
      dueToday: false,
      text: dDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      colorClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50'
    };
  }
};

/**
 * Standard debounce implementation
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait timeout in ms
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Format raw date to ISO string input (YYYY-MM-DD)
 * @param {string|Date} dateStr - Date to convert
 */
export const formatDateToInput = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toISOString().split('T')[0];
};
