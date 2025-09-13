import React from 'react';
import Icon from '../AppIcon';

const ProgressIndicator = ({ 
  points = 0, 
  level = 1, 
  streak = 0, 
  nextLevelPoints = 1500,
  className = "" 
}) => {
  const progressPercentage = (points / nextLevelPoints) * 100;

  return (
    <div className={`bg-card rounded-lg p-4 shadow-elevation-1 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={20} color="var(--color-accent)" />
          <span className="font-data text-lg font-semibold text-foreground">{points?.toLocaleString()}</span>
          <span className="font-caption text-sm text-muted-foreground">eco-points</span>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <Icon name="Flame" size={16} color="var(--color-warning)" />
            <span className="font-data text-sm font-medium text-warning">{streak}</span>
          </div>
          
          <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 rounded-full">
            <Icon name="Star" size={14} color="var(--color-success)" />
            <span className="font-caption text-xs font-semibold text-success">Level {level}</span>
          </div>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="font-caption text-xs text-muted-foreground">Progress to Level {level + 1}</span>
          <span className="font-data text-xs text-muted-foreground">
            {nextLevelPoints - points} points to go
          </span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all duration-500 ease-out animate-grow"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;