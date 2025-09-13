import React from 'react';
import Icon from '../../../components/AppIcon';


const ProgressHeader = ({ 
  currentModule, 
  currentLesson, 
  sessionStats,
  totalProgress 
}) => {
  const timeRemaining = sessionStats?.estimatedTimeRemaining || '15 min';
  const earnedPoints = sessionStats?.earnedPoints || 0;
  const completionPercentage = sessionStats?.completionPercentage || 0;

  return (
    <div className="bg-card border-b border-border">
      <div className="px-6 py-4">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
          <Icon name="BookOpen" size={14} />
          <span>{currentModule?.title}</span>
          <Icon name="ChevronRight" size={12} />
          <span className="text-foreground font-medium">{currentLesson?.title}</span>
        </div>

        {/* Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Lesson Progress */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="Target" size={16} color="var(--color-primary)" />
                <span className="font-caption text-sm font-medium">Lesson Progress</span>
              </div>
              <span className="font-data text-sm font-bold text-primary">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-success transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          {/* Time Remaining */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} color="var(--color-warning)" />
              <span className="font-caption text-sm font-medium">Time Remaining</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-data text-lg font-bold text-warning">{timeRemaining}</span>
              <span className="text-xs text-muted-foreground">estimated</span>
            </div>
          </div>

          {/* Session Points */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Zap" size={16} color="var(--color-accent)" />
              <span className="font-caption text-sm font-medium">Session Points</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-data text-lg font-bold text-accent">+{earnedPoints}</span>
              <span className="text-xs text-muted-foreground">eco-points</span>
            </div>
          </div>

          {/* Overall Progress */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} color="var(--color-success)" />
              <span className="font-caption text-sm font-medium">Course Progress</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-data text-lg font-bold text-success">{totalProgress}%</span>
              <span className="text-xs text-muted-foreground">complete</span>
            </div>
          </div>
        </div>

        {/* Achievement Notifications */}
        {earnedPoints > 0 && (
          <div className="mt-4 bg-accent/10 border border-accent/20 rounded-lg p-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Icon name="Star" size={16} color="white" />
              </div>
              <div>
                <p className="font-medium text-accent">Great Progress!</p>
                <p className="text-sm text-muted-foreground">
                  You've earned {earnedPoints} eco-points in this session. Keep learning to unlock more rewards!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressHeader;