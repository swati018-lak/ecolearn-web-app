import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementGrid = ({ achievements }) => {
  const getBadgeIcon = (category) => {
    const iconMap = {
      'Environmental Champion': 'Award',
      'Tree Planter': 'TreePine',
      'Waste Warrior': 'Recycle',
      'Energy Saver': 'Zap',
      'Quiz Master': 'Brain',
      'Challenge Completer': 'Trophy',
      'Learning Streak': 'Flame',
      'Community Helper': 'Users'
    };
    return iconMap?.[category] || 'Medal';
  };

  const getBadgeColor = (category) => {
    const colorMap = {
      'Environmental Champion': 'var(--color-accent)',
      'Tree Planter': 'var(--color-success)',
      'Waste Warrior': 'var(--color-secondary)',
      'Energy Saver': 'var(--color-warning)',
      'Quiz Master': 'var(--color-primary)',
      'Challenge Completer': 'var(--color-accent)',
      'Learning Streak': 'var(--color-error)',
      'Community Helper': 'var(--color-secondary)'
    };
    return colorMap?.[category] || 'var(--color-muted-foreground)';
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {achievements?.map((achievement) => (
        <div 
          key={achievement?.id}
          className="bg-card rounded-lg p-4 shadow-elevation-1 hover:shadow-elevation-2 transition-smooth border border-border"
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-muted rounded-full flex items-center justify-center">
              <Icon 
                name={getBadgeIcon(achievement?.category)} 
                size={28} 
                color={getBadgeColor(achievement?.category)} 
              />
            </div>
            
            <h4 className="font-semibold text-sm text-foreground mb-1 line-clamp-2">
              {achievement?.title}
            </h4>
            
            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
              {achievement?.description}
            </p>
            
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <Icon name="Calendar" size={12} />
              <span>{new Date(achievement.unlockedAt)?.toLocaleDateString('en-IN')}</span>
            </div>
            
            {achievement?.points && (
              <div className="mt-2 flex items-center justify-center gap-1">
                <Icon name="Zap" size={12} color="var(--color-accent)" />
                <span className="font-data text-xs font-medium text-accent">
                  +{achievement?.points}
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AchievementGrid;