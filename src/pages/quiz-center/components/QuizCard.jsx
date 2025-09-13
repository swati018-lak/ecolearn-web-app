import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizCard = ({ quiz, onStartQuiz, className = "" }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'text-success bg-success/10';
      case 'medium':
        return 'text-warning bg-warning/10';
      case 'hard':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getTopicIcon = (topic) => {
    const topicIcons = {
      'Climate Change': 'Thermometer',
      'Renewable Energy': 'Zap',
      'Water Conservation': 'Droplets',
      'Waste Management': 'Recycle',
      'Biodiversity': 'Leaf',
      'Air Pollution': 'Wind',
      'Sustainable Living': 'Home',
      'Forest Conservation': 'Trees'
    };
    return topicIcons?.[topic] || 'HelpCircle';
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-6 hover:shadow-elevation-2 transition-smooth ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
            <Icon name={getTopicIcon(quiz?.topic)} size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground">{quiz?.title}</h3>
            <p className="text-sm text-muted-foreground">{quiz?.topic}</p>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz?.difficulty)}`}>
          {quiz?.difficulty}
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{quiz?.description}</p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="HelpCircle" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm text-muted-foreground">{quiz?.questionCount} questions</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm text-muted-foreground">{quiz?.duration} mins</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Star" size={16} color="var(--color-accent)" />
          <span className="text-sm text-muted-foreground">{quiz?.maxPoints} points</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm text-muted-foreground">{quiz?.attempts} attempts</span>
        </div>
      </div>
      {quiz?.bestScore && (
        <div className="flex items-center justify-between p-3 bg-success/5 rounded-lg mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Trophy" size={16} color="var(--color-success)" />
            <span className="text-sm font-medium text-success">Best Score: {quiz?.bestScore}%</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Zap" size={14} color="var(--color-accent)" />
            <span className="text-xs font-data text-accent">{quiz?.bestPoints} pts</span>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {quiz?.completed && (
            <div className="flex items-center space-x-1 text-success">
              <Icon name="CheckCircle" size={16} />
              <span className="text-xs font-medium">Completed</span>
            </div>
          )}
          {quiz?.isNew && (
            <div className="px-2 py-1 bg-accent/10 text-accent rounded-full">
              <span className="text-xs font-medium">New</span>
            </div>
          )}
        </div>
        
        <Button
          variant={quiz?.completed ? "outline" : "default"}
          size="sm"
          onClick={() => onStartQuiz(quiz)}
          iconName={quiz?.completed ? "RotateCcw" : "Play"}
          iconPosition="left"
          iconSize={16}
        >
          {quiz?.completed ? "Retake" : "Start Quiz"}
        </Button>
      </div>
    </div>
  );
};

export default QuizCard;