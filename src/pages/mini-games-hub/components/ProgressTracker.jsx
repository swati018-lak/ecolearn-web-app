import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressTracker = ({ completedGames, totalGames, totalEcoPoints, averageScore }) => {
  const completionPercentage = (completedGames / totalGames) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {/* Games Completed */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="CheckCircle" size={24} color="var(--color-success)" />
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{completedGames}/{totalGames}</div>
            <div className="text-sm text-muted-foreground">Games Completed</div>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Progress</span>
            <span className="text-muted-foreground">{Math.round(completionPercentage)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-2 bg-success rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Total Eco Points */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Star" size={24} color="var(--color-accent)" />
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{totalEcoPoints}</div>
            <div className="text-sm text-muted-foreground">Eco Points Earned</div>
          </div>
        </div>
        <div className="mt-3 text-xs text-success font-medium">
          <Icon name="TrendingUp" size={12} className="inline mr-1" />
          From gaming activities
        </div>
      </div>

      {/* Average Score */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Trophy" size={24} color="var(--color-warning)" />
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{averageScore}</div>
            <div className="text-sm text-muted-foreground">Average Score</div>
          </div>
        </div>
        <div className="mt-3 text-xs text-muted-foreground">
          Across all completed games
        </div>
      </div>

      {/* Gaming Level */}
      <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Zap" size={24} color="var(--color-primary)" />
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">Level 3</div>
            <div className="text-sm text-muted-foreground">Gaming Level</div>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Next Level</span>
            <span className="text-muted-foreground">75%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-2 bg-primary rounded-full transition-all duration-500"
              style={{ width: '75%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;