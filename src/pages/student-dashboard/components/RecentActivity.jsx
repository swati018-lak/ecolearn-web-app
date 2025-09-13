import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'lesson': return 'BookOpen';
      case 'quiz': return 'Brain';
      case 'challenge': return 'Target';
      case 'badge': return 'Award';
      case 'points': return 'Zap';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'lesson': return 'primary';
      case 'quiz': return 'secondary';
      case 'challenge': return 'success';
      case 'badge': return 'accent';
      case 'points': return 'warning';
      default: return 'muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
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
        <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
        <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {activities?.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors duration-200">
            <div className={`w-8 h-8 bg-${getActivityColor(activity?.type)}/10 rounded-full flex items-center justify-center flex-shrink-0`}>
              <Icon 
                name={getActivityIcon(activity?.type)} 
                size={14} 
                color={`var(--color-${getActivityColor(activity?.type)})`} 
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground font-medium">{activity?.title}</p>
              <p className="text-xs text-muted-foreground">{activity?.description}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  {formatTimeAgo(activity?.timestamp)}
                </span>
                {activity?.points && (
                  <div className="flex items-center space-x-1">
                    <Icon name="Plus" size={10} color="var(--color-success)" />
                    <span className="text-xs font-medium text-success">{activity?.points} pts</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {activities?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Activity" size={32} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No recent activity</p>
          <p className="text-xs text-muted-foreground">Start learning to see your progress here!</p>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;