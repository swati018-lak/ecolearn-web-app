import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressOverview = ({ 
  ecoPoints, 
  level, 
  nextLevelPoints, 
  streak, 
  badges 
}) => {
  const progressPercentage = (ecoPoints / nextLevelPoints) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Eco Points Card */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="Zap" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Eco Points</p>
              <p className="text-2xl font-bold text-foreground">{ecoPoints?.toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Level {level}</span>
            <span>Level {level + 1}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-2 bg-gradient-to-r from-accent to-warning rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-center">
            {nextLevelPoints - ecoPoints} points to next level
          </p>
        </div>
      </div>
      {/* Streak Card */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
            <Icon name="Flame" size={20} color="var(--color-warning)" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Learning Streak</p>
            <p className="text-2xl font-bold text-foreground">{streak} days</p>
          </div>
        </div>
        <div className="mt-3 flex items-center space-x-1">
          <Icon name="TrendingUp" size={14} color="var(--color-success)" />
          <span className="text-xs text-success">Keep it up!</span>
        </div>
      </div>
      {/* Badges Card */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
              <Icon name="Award" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Badges Earned</p>
              <p className="text-2xl font-bold text-foreground">{badges?.length}</p>
            </div>
          </div>
        </div>
        
        <div className="flex -space-x-2">
          {badges?.slice(0, 4)?.map((badge, index) => (
            <div 
              key={badge?.id}
              className="w-8 h-8 bg-gradient-to-br from-accent to-warning rounded-full border-2 border-card flex items-center justify-center"
              title={badge?.name}
            >
              <Icon name={badge?.icon} size={14} color="white" />
            </div>
          ))}
          {badges?.length > 4 && (
            <div className="w-8 h-8 bg-muted rounded-full border-2 border-card flex items-center justify-center">
              <span className="text-xs font-medium">+{badges?.length - 4}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressOverview;