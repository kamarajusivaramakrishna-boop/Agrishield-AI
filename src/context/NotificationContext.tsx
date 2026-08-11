import React, { createContext, useContext, useState } from 'react';

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'WICKET' | 'FOUR' | 'SIX' | 'MILESTONE' | 'INFO';
  timestamp: string;
}

interface NotificationContextType {
  notifications: ToastNotification[];
  addNotification: (notification: Omit<ToastNotification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  isNotificationsEnabled: boolean;
  toggleNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState<boolean>(true);

  const addNotification = (n: Omit<ToastNotification, 'id' | 'timestamp'>) => {
    if (!isNotificationsEnabled) return;
    const newToast: ToastNotification = {
      ...n,
      id: `toast-${Date.now()}-${Math.random()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setNotifications((prev) => [newToast, ...prev].slice(0, 5));

    // Auto dismiss after 5s
    setTimeout(() => {
      removeNotification(newToast.id);
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleNotifications = () => {
    setIsNotificationsEnabled((prev) => !prev);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        isNotificationsEnabled,
        toggleNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotifications must be used within NotificationProvider');
  return context;
};
