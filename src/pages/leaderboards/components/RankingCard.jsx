import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RankingCard = ({ 
  student, 
  rank, 
  isCurrentUser = false, 
  onViewProfile, 
  onSendCongrats,
  showActions = true 
}) => {
  const getRankIcon = (position) => {
    switch (position) {
      case 1: return { icon: 'Crown', color: 'var(--color-warning)' };
      case 2: return { icon: 'Medal', color: '#C0C0C0' };
      case 3: return { icon: 'Award', color: '#CD7F32' };
      default: return { icon: 'Hash', color: 'var(--color-muted-foreground)' };
    }
  };

  const rankInfo = getRankIcon(rank);

  return (
    <div className={`
      bg-card rounded-lg p-4 shadow-elevation-1 transition-smooth
      ${isCurrentUser ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-elevation-2'}
    `}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Rank */}
          <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-full">
            <Icon name={rankInfo?.icon} size={20} color={rankInfo?.color} />
            {rank > 3 && (
              <span className="font-data text-sm font-bold text-muted-foreground">
                {rank}
              </span>
            )}
          </div>

          {/* Profile */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Image
                src={student?.avatar}
                alt={student?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {student?.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-card" />
              )}
            </div>
            
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-heading font-semibold text-foreground">
                  {student?.name}
                </h3>
                {isCurrentUser && (
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    You
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <span>{student?.school}</span>
                <span>•</span>
                <span>Class {student?.class}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center space-x-6">
          <div className="text-right">
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={16} color="var(--color-accent)" />
              <span className="font-data text-lg font-bold text-foreground">
                {student?.ecoPoints?.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center space-x-1 justify-end">
              <Icon name="Star" size={12} color="var(--color-success)" />
              <span className="font-caption text-xs text-success">
                Level {student?.level}
              </span>
            </div>
          </div>

          {/* Recent Achievement */}
          {student?.recentAchievement && (
            <div className="flex items-center space-x-2 px-3 py-2 bg-success/10 rounded-lg">
              <Icon name="Trophy" size={16} color="var(--color-success)" />
              <span className="font-caption text-xs font-medium text-success">
                {student?.recentAchievement}
              </span>
            </div>
          )}

          {/* Actions */}
          {showActions && !isCurrentUser && (
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onViewProfile(student?.id)}
                className="w-8 h-8"
              >
                <Icon name="Eye" size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onSendCongrats(student?.id)}
                className="w-8 h-8"
              >
                <Icon name="Heart" size={16} />
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Progress Indicator */}
      {student?.weeklyProgress && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Weekly Progress</span>
            <span className="font-data font-medium text-foreground">
              +{student?.weeklyProgress} points
            </span>
          </div>
          <div className="mt-2 w-full bg-muted rounded-full h-2">
            <div 
              className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all duration-500"
              style={{ width: `${Math.min((student?.weeklyProgress / 500) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default RankingCard;