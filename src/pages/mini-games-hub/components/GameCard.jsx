import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const GameCard = ({ game, onPlay }) => {
  const [showDetails, setShowDetails] = useState(false);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-success';
      case 'medium': return 'text-warning';
      case 'hard': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getDifficultyBg = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-success/10';
      case 'medium': return 'bg-warning/10';
      case 'hard': return 'bg-destructive/10';
      default: return 'bg-muted/10';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'waste': return 'Recycle';
      case 'energy': return 'Zap';
      case 'conservation': return 'TreePine';
      case 'climate': return 'CloudRain';
      case 'water': return 'Droplets';
      case 'transport': return 'Car';
      default: return 'Gamepad2';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-1 border border-border overflow-hidden hover:shadow-elevation-2 transition-all duration-200 group">
      {/* Game Thumbnail */}
      <div className="relative">
        <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <Icon name={getCategoryIcon(game?.category)} size={48} color="var(--color-primary)" />
        </div>
        
        {/* Overlay Info */}
        <div className="absolute top-2 left-2 flex space-x-1">
          <div className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyBg(game?.difficulty)} ${getDifficultyColor(game?.difficulty)}`}>
            {game?.difficulty}
          </div>
          {game?.completed && (
            <div className="px-2 py-1 bg-success/10 text-success rounded text-xs font-medium">
              ✓ Completed
            </div>
          )}
        </div>

        <div className="absolute top-2 right-2 flex items-center space-x-1 bg-black/20 rounded px-2 py-1">
          <Icon name="Star" size={12} color="var(--color-warning)" />
          <span className="text-xs text-white font-medium">{game?.rating}</span>
        </div>

        <div className="absolute bottom-2 right-2 bg-accent/90 text-white px-2 py-1 rounded text-xs font-medium">
          +{game?.ecoPoints} eco-points
        </div>
      </div>

      {/* Game Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
            {game?.title}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            className="p-1"
          >
            <Icon name={showDetails ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {game?.description}
        </p>

        {/* Game Stats */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>{game?.playTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="BarChart" size={12} />
            <span>Level {game?.requiredLevel}+</span>
          </div>
        </div>

        {/* Best Score */}
        {game?.completed && game?.bestScore > 0 && (
          <div className="flex items-center justify-between text-xs mb-3">
            <span className="text-muted-foreground">Best Score:</span>
            <span className="font-semibold text-foreground">{game?.bestScore?.toLocaleString()}</span>
          </div>
        )}

        {/* Expanded Details */}
        {showDetails && (
          <div className="border-t pt-3 mt-3 space-y-3">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-2">Learning Objectives:</h4>
              <div className="flex flex-wrap gap-1">
                {game?.learningObjectives?.map((objective, index) => (
                  <span 
                    key={index}
                    className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                  >
                    {objective}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Play Button */}
        <Button
          variant={game?.completed ? "outline" : "default"}
          fullWidth
          onClick={onPlay}
          iconName="Play"
          iconPosition="left"
          iconSize={16}
          className="mt-3"
        >
          {game?.completed ? 'Play Again' : 'Start Game'}
        </Button>
      </div>
    </div>
  );
};

export default GameCard;