import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UserPositionCard = ({ 
  currentUser, 
  currentRank, 
  nearbyUsers = [], 
  onViewProfile 
}) => {
  if (!currentUser) return null;

  const getRankChange = () => {
    const change = currentUser?.rankChange || 0;
    if (change > 0) {
      return {
        icon: 'TrendingUp',
        color: 'var(--color-success)',
        text: `+${change}`,
        label: 'positions up'
      };
    } else if (change < 0) {
      return {
        icon: 'TrendingDown',
        color: 'var(--color-error)',
        text: `${change}`,
        label: 'positions down'
      };
    }
    return {
      icon: 'Minus',
      color: 'var(--color-muted-foreground)',
      text: '0',
      label: 'no change'
    };
  };

  const rankChange = getRankChange();

  return (
    <div className="bg-gradient-to-r from-primary/10 to-success/10 rounded-lg p-6 shadow-elevation-1 border border-primary/20">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-lg font-bold text-foreground">Your Position</h2>
        <div className="flex items-center space-x-2">
          <Icon name={rankChange?.icon} size={16} color={rankChange?.color} />
          <span className="font-data text-sm font-medium" style={{ color: rankChange?.color }}>
            {rankChange?.text} {rankChange?.label}
          </span>
        </div>
      </div>
      {/* Current User Card */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-full">
              <span className="font-data text-lg font-bold text-primary-foreground">
                {currentRank}
              </span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Image
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-heading font-semibold text-foreground">
                  {currentUser?.name}
                </h3>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <span>{currentUser?.school}</span>
                  <span>•</span>
                  <span>Class {currentUser?.class}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center space-x-1 justify-end">
              <Icon name="Zap" size={16} color="var(--color-accent)" />
              <span className="font-data text-lg font-bold text-foreground">
                {currentUser?.ecoPoints?.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center space-x-1 justify-end">
              <Icon name="Star" size={12} color="var(--color-success)" />
              <span className="font-caption text-xs text-success">
                Level {currentUser?.level}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Nearby Competitors */}
      {nearbyUsers?.length > 0 && (
        <div>
          <h3 className="font-heading text-sm font-semibold text-foreground mb-3">
            Nearby Competitors
          </h3>
          <div className="space-y-2">
            {nearbyUsers?.map((user, index) => (
              <div
                key={user?.id}
                className="flex items-center justify-between p-3 bg-card/50 rounded-lg hover:bg-card transition-smooth"
              >
                <div className="flex items-center space-x-3">
                  <span className="font-data text-sm font-medium text-muted-foreground w-6">
                    {user?.rank}
                  </span>
                  <Image
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-sm text-foreground">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.school}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="Zap" size={12} color="var(--color-accent)" />
                    <span className="font-data text-sm font-medium text-foreground">
                      {user?.ecoPoints?.toLocaleString()}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewProfile(user?.id)}
                    className="w-6 h-6"
                  >
                    <Icon name="Eye" size={12} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Quick Stats */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="font-data text-lg font-bold text-foreground">
              {currentUser?.challengesCompleted || 0}
            </div>
            <div className="font-caption text-xs text-muted-foreground">Challenges</div>
          </div>
          <div className="text-center">
            <div className="font-data text-lg font-bold text-foreground">
              {currentUser?.streak || 0}
            </div>
            <div className="font-caption text-xs text-muted-foreground">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="font-data text-lg font-bold text-foreground">
              {currentUser?.badges || 0}
            </div>
            <div className="font-caption text-xs text-muted-foreground">Badges</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPositionCard;