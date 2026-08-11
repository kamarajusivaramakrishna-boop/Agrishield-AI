import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Award, Zap, X, Bell } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotifications();

  const getIcon = (type: string) => {
    switch (type) {
      case 'WICKET':
        return <Flame className="w-5 h-5 text-rose-400" />;
      case 'SIX':
        return <Zap className="w-5 h-5 text-purple-400" />;
      case 'FOUR':
        return <Zap className="w-5 h-5 text-emerald-400" />;
      case 'MILESTONE':
        return <Award className="w-5 h-5 text-amber-400" />;
      default:
        return <Bell className="w-5 h-5 text-blue-400" />;
    }
  };

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'WICKET':
        return 'border-rose-500/40 bg-rose-950/80 text-rose-200';
      case 'SIX':
        return 'border-purple-500/40 bg-purple-950/80 text-purple-200';
      case 'FOUR':
        return 'border-emerald-500/40 bg-emerald-950/80 text-emerald-200';
      case 'MILESTONE':
        return 'border-amber-500/40 bg-amber-950/80 text-amber-200';
      default:
        return 'border-blue-500/40 bg-slate-900/90 text-slate-200';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {notifications.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.8 }}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl ${getBadgeStyle(
              toast.type
            )}`}
          >
            <div className="p-2 rounded-lg bg-black/20 shrink-0">{getIcon(toast.type)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-xs uppercase tracking-wider text-emerald-400">{toast.title}</span>
                <span className="text-[10px] opacity-60">{toast.timestamp}</span>
              </div>
              <p className="text-sm font-medium mt-0.5 line-clamp-2">{toast.message}</p>
            </div>
            <button
              onClick={() => removeNotification(toast.id)}
              className="text-slate-400 hover:text-white transition-colors p-1"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
