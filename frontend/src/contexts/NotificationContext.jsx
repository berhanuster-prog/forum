import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';

import { useAuth } from './AuthContext';

import {
  authService,
} from '../services/auth/auth.service.js';

import {
  notificationService,
} from '../services/notification/notification.service.js';


const NotificationContext =
  createContext(undefined);


/**
 * NEW - Notification provider.
 */
export function NotificationProvider({
  children,
}) {

  const { user, loading } = useAuth();

  const token = user
    ? authService.getStoredToken()
    : null;

  return (
    <NotificationSession
      key={token || 'guest'}
      token={token}
      enabled={!loading && !!user && !!token}
    >
      {children}
    </NotificationSession>
  );

}


/**
 * NEW - Manage authenticated notification session.
 */
function NotificationSession({
  children,
  token,
  enabled,
}) {

  const [notifications, setNotifications] =
    useState([]);

  const [unreadCount, setUnreadCount] =
    useState(0);

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const requestRef = useRef(null);

  const activeRef = useRef(false);


  /**
   * NEW - Refresh notifications.
   */
  const refreshNotifications = useCallback(
    async () => {

      if (!enabled || !activeRef.current) {
        return;
      }

      // Cancel older requests.

      requestRef.current?.abort();

      const controller = new AbortController();

      requestRef.current = controller;

      try {

        setIsLoading(true);
        setError('');

        const response =
          await notificationService.getNotifications({
            limit: 100,
            signal: controller.signal,
          });

        if (
          controller.signal.aborted ||
          !activeRef.current
        ) {
          return;
        }

        setNotifications(
          response.data?.notifications || []
        );

        setUnreadCount(
          Number(response.data?.unreadCount) || 0
        );

      } catch (error) {

        if (
          !controller.signal.aborted &&
          activeRef.current
        ) {

          setError(
            error.response?.data?.msg ||
            error.response?.data?.message ||
            'Failed to load notifications.'
          );

        }

      } finally {

        if (
          !controller.signal.aborted &&
          activeRef.current
        ) {
          setIsLoading(false);
        }

      }

    },
    [enabled]
  );


  /**
   * Load notifications on login and when the tab regains focus.
   */
  useEffect(() => {

    if (!enabled || !token) {
      return;
    }

    activeRef.current = true;

    refreshNotifications();

    window.addEventListener(
      'focus',
      refreshNotifications
    );

    // Cleanup on logout or unmount.

    return () => {

      activeRef.current = false;

      requestRef.current?.abort();

      window.removeEventListener(
        'focus',
        refreshNotifications
      );

    };

  }, [
    enabled,
    token,
    refreshNotifications,
  ]);


  /**
   * NEW - Mark notification as read.
   */
  const markAsRead = async notificationId => {

    await notificationService.markAsRead(
      notificationId
    );

    await refreshNotifications();

  };


  /**
   * NEW - Mark all notifications as read.
   */
  const markAllAsRead = async () => {

    await notificationService.markAllAsRead();

    await refreshNotifications();

  };


  /**
   * NEW - Delete notification.
   */
  const deleteNotification = async notificationId => {

    await notificationService.deleteNotification(
      notificationId
    );

    await refreshNotifications();

  };


  const value = {
    notifications,
    unreadCount,
    isLoading,
    error,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };


  return (
    <NotificationContext.Provider value={value}>

      {children}

    </NotificationContext.Provider>
  );

}


/**
 * NEW - Notification context hook.
 */
export function useNotifications() {

  const context = useContext(
    NotificationContext
  );

  if (context === undefined) {

    throw new Error(
      'useNotifications must be used within NotificationProvider'
    );

  }

  return context;

}