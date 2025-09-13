import React from 'react';
import Button from '../../../components/ui/Button'; // Corrected path
import Icon from '../../../components/AppIcon'; // Corrected path

const GameOverScreen = ({ 
  gameState, 
  score, 
  ecoPoints, 
  timeElapsed, 
  objectives, 
  onRestart, 
  onQuit,
  gameTitle 
}) => {
  const isGameComplete = gameState === 'completed';
  const completedObjectives = objectives?.filter(obj => obj?.completed)?.length || 0;
  const totalObjectives = objectives?.length || 0;
  const completionPercentage = totalObjectives > 0 ? (completedObjectives / totalObjectives) * 100 : 0;
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const getPerformanceRating = () => {
    if (completionPercentage === 100) return { rating: 'Excellent!', icon: 'Trophy', color: 'warning' };
    if (completionPercentage >= 80) return { rating: 'Great Job!', icon: 'Star', color: 'success' };
    if (completionPercentage >= 60) return { rating: 'Good Effort!', icon: 'ThumbsUp', color: 'primary' };
    if (completionPercentage >= 40) return { rating: 'Keep Trying!', icon: 'Target', color: 'secondary' };
    return { rating: 'Try Again!', icon: 'RotateCcw', color: 'muted-foreground' };
  };

  const performance = getPerformanceRating();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg p-8 shadow-xl border border-border max-w-lg w-full mx-4">
        {/* Header */}
        <div className="text-center mb-6">
          <div className={`w-20 h-20 bg-${performance?.color}/10 rounded-full flex items-center justify-center mx-auto mb-4`}>
            <Icon 
              name={performance?.icon} 
              size={40} 
              color={`var(--color-${performance?.color})`} 
            />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            {isGameComplete ? 'Mission Complete!' : 'Game Over'}
          </h2>
          <p className="text-lg text-muted-foreground">{gameTitle}</p>
          <p className={`text-lg font-semibold text-${performance?.color} mt-2`}>
            {performance?.rating}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Star" size={20} color="var(--color-warning)" />
              <span className="text-sm text-muted-foreground">Final Score</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{score?.toLocaleString()}</div>
          </div>
          
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Leaf" size={20} color="var(--color-success)" />
              <span className="text-sm text-muted-foreground">Eco Points</span>
            </div>
            <div className="text-2xl font-bold text-foreground">+{ecoPoints}</div>
          </div>
          
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Clock" size={20} color="var(--color-primary)" />
              <span className="text-sm text-muted-foreground">Time</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{formatTime(timeElapsed)}</div>
          </div>
          
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Target" size={20} color="var(--color-accent)" />
              <span className="text-sm text-muted-foreground">Objectives</span>
            </div>
            <div className="text-2xl font-bold text-foreground">
              {completedObjectives}/{totalObjectives}
            </div>
          </div>
        </div>

        {/* Objectives Detail */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Objectives Completed</h3>
          <div className="space-y-2">
            {objectives?.map((objective) => (
              <div key={objective?.id} className="flex items-center space-x-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  objective?.completed ? 'bg-success' : 'bg-muted'
                }`}>
                  {objective?.completed ? (
                    <Icon name="Check" size={12} color="white" />
                  ) : (
                    <Icon name="X" size={12} color="var(--color-muted-foreground)" />
                  )}
                </div>
                <span className={`text-sm ${
                  objective?.completed ? 'text-success' : 'text-muted-foreground'
                }`}>
                  {objective?.text}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {objective?.progress}/{objective?.target}
                </span>
              </div>
            ))}
          </div>
          
          {/* Progress Bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="text-muted-foreground">{Math.round(completionPercentage)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="h-2 bg-gradient-to-r from-success to-primary rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Learning Summary */}
        {isGameComplete && (
          <div className="mb-6 p-4 bg-success/10 rounded-lg border border-success/20">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="BookOpen" size={16} color="var(--color-success)" />
              <h4 className="font-semibold text-success">Environmental Impact</h4>
            </div>
            <p className="text-sm text-success/80">
              Great job! You've learned valuable lessons about environmental conservation and earned {ecoPoints} eco-points. 
              Keep playing to discover more ways to protect our planet!
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            variant="default"
            fullWidth
            onClick={onRestart}
            iconName="RotateCcw"
            iconPosition="left"
            iconSize={16}
          >
            {isGameComplete ? 'Play Again' : 'Try Again'}
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            onClick={onQuit}
            iconName="Home"
            iconPosition="left"
            iconSize={16}
          >
            Return to Games Hub
          </Button>
        </div>

        {/* Share Achievement */}
        {isGameComplete && (
          <div className="mt-4 pt-4 border-t border-border">
            <Button
              variant="ghost"
              fullWidth
              iconName="Share"
              iconPosition="left"
              iconSize={16}
            >
              Share Your Achievement
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameOverScreen;