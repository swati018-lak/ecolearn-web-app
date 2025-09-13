import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications }) => {
  const [showAll, setShowAll] = useState(false);
  const displayNotifications = showAll ? notifications : notifications?.slice(0, 3);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'achievement': return 'Award';
      case 'challenge': return 'Target';
      case 'reminder': return 'Bell';
      case 'update': return 'Info';
      case 'social': return 'Users';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'achievement': return 'success';
      case 'challenge': return 'accent';
      case 'reminder': return 'warning';
      case 'update': return 'secondary';
      case 'social': return 'primary';
      default: return 'muted';
    }
  };

  const formatNotificationTime = (timestamp) => {
    const now = new Date();
    const notifTime = new Date(timestamp);
    const diff = now - notifTime;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
        <div className="flex items-center space-x-2">
          {notifications?.filter(n => !n?.read)?.length > 0 && (
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          )}
          <Icon name="Bell" size={16} color="var(--color-muted-foreground)" />
        </div>
      </div>
      <div className="space-y-3">
        {displayNotifications?.map((notification, index) => (
          <div 
            key={index} 
            className={`flex items-start space-x-3 p-3 rounded-lg transition-colors duration-200 ${
              notification?.read ? 'hover:bg-muted/30' : 'bg-accent/5 hover:bg-accent/10'
            }`}
          >
            <div className={`w-8 h-8 bg-${getNotificationColor(notification?.type)}/10 rounded-full flex items-center justify-center flex-shrink-0`}>
              <Icon 
                name={getNotificationIcon(notification?.type)} 
                size={14} 
                color={`var(--color-${getNotificationColor(notification?.type)})`} 
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${notification?.read ? 'text-muted-foreground' : 'text-foreground font-medium'}`}>
                {notification?.title}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{notification?.message}</p>
              <span className="text-xs text-muted-foreground">
                {formatNotificationTime(notification?.timestamp)}
              </span>
            </div>
            
            {!notification?.read && (
              <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>
      {notifications?.length > 3 && (
        <div className="mt-4 pt-3 border-t border-border">
          <Button 
            variant="ghost" 
            size="sm" 
            fullWidth
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={14}
            className="text-xs"
          >
            {showAll ? 'Show Less' : `View All (${notifications?.length})`}
          </Button>
        </div>
      )}
      {notifications?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Bell" size={32} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No new notifications</p>
          <p className="text-xs text-muted-foreground">You're all caught up!</p>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;