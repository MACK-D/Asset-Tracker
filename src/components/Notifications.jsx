import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle, Package, XCircle, Filter, Check, User } from 'lucide-react';
import { api } from '../api';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const notificationsData = await api.getNotifications();
      setNotifications(notificationsData);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      const result = await api.markNotificationRead(notificationId);
      if (result.success) {
        setNotifications(notifications.map(notification => 
          notification.id === notificationId 
            ? { ...notification, read: true }
            : notification
        ));
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.type.toLowerCase() === filter.toLowerCase();
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'Approval':
        return CheckCircle;
      case 'Assignment':
        return Package;
      case 'Rejection':
        return XCircle;
      case 'Asset Added':
        return Package;
      case 'Asset Deleted':
        return XCircle;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'Approval':
        return 'bg-green-100 text-green-600 border-green-200';
      case 'Assignment':
        return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'Rejection':
        return 'bg-red-100 text-red-600 border-red-200';
      case 'Asset Added':
        return 'bg-purple-100 text-purple-600 border-purple-200';
      case 'Asset Deleted':
        return 'bg-gray-100 text-gray-600 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600">Stay updated with system activities</p>
        </div>
        {unreadCount > 0 && (
          <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg">
            <Bell size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-blue-800">
              {unreadCount} unread
            </span>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center space-x-2 mb-2">
          <Filter size={16} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-700">Filter by:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'unread', label: 'Unread' },
            { value: 'approval', label: 'Approvals' },
            { value: 'assignment', label: 'Assignments' },
            { value: 'rejection', label: 'Rejections' }
          ].map((filterOption) => (
            <button
              key={filterOption.value}
              onClick={() => setFilter(filterOption.value)}
              className={`
                px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200
                ${filter === filterOption.value
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-transparent'
                }
              `}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Bell size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No notifications found</h3>
            <p className="text-gray-500">
              {filter === 'all' 
                ? 'You have no notifications at the moment.' 
                : `No ${filter} notifications found.`
              }
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => {
            const Icon = getNotificationIcon(notification.type);
            const colorClasses = getNotificationColor(notification.type);
            
            return (
              <div
                key={notification.id}
                className={`
                  bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden
                  transition-all duration-200 hover:shadow-md
                  ${!notification.read ? 'border-l-4 border-l-blue-500 bg-blue-50/30' : ''}
                `}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${colorClasses}`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`
                            px-2 py-1 text-xs font-medium rounded-full
                            ${colorClasses.replace('border-', 'bg-').replace('text-', 'text-').split(' ')[0]} 
                            ${colorClasses.replace('border-', 'bg-').replace('text-', 'text-').split(' ')[1]}
                          `}>
                            {notification.type}
                          </span>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                        <p className={`text-sm ${!notification.read ? 'font-medium text-gray-900' : 'text-gray-700'}`}>
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{notification.date}</p>
                      </div>
                    </div>
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Mark as read"
                      >
                        <Check size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Notifications;