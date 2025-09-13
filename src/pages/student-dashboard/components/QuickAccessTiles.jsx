import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickAccessTiles = ({ lessonsProgress, activeQuizzes, activeChallenges, leaderboardRank }) => {
  const navigate = useNavigate();

  const tiles = [
    {
      title: 'Interactive Lessons',
      description: `${lessonsProgress?.completed}/${lessonsProgress?.total} completed`,
      icon: 'BookOpen',
      color: 'primary',
      bgColor: 'bg-primary/10',
      route: '/interactive-lessons',
      progress: (lessonsProgress?.completed / lessonsProgress?.total) * 100,
      action: 'Continue Learning'
    },
    {
      title: 'Mini Games',
      description: '4 environmental games available',
      icon: 'Gamepad2',
      color: 'warning',
      bgColor: 'bg-warning/10',
      route: '/mini-games-hub',
      progress: null,
      action: 'Play Games'
    },
    {
      title: 'Quiz Center',
      description: `${activeQuizzes} new quizzes available`,
      icon: 'Brain',
      color: 'secondary',
      bgColor: 'bg-secondary/10',
      route: '/quiz-center',
      progress: null,
      action: 'Take Quiz'
    },
    {
      title: 'Leaderboards',
      description: `Rank #${leaderboardRank} in your school`,
      icon: 'Trophy',
      color: 'accent',
      bgColor: 'bg-accent/10',
      route: '/leaderboards',
      progress: null,
      action: 'View Rankings'
    }
  ];

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Quick Access</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiles?.map((tile, index) => (
          <div 
            key={index}
            className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border hover:shadow-elevation-2 transition-all duration-200 cursor-pointer group"
            onClick={() => navigate(tile?.route)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-12 h-12 ${tile?.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                <Icon name={tile?.icon} size={24} color={`var(--color-${tile?.color})`} />
              </div>
              <Icon name="ArrowUpRight" size={16} color="var(--color-muted-foreground)" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            
            <h3 className="font-semibold text-foreground mb-1">{tile?.title}</h3>
            <p className="text-sm text-muted-foreground mb-3">{tile?.description}</p>
            
            {tile?.progress !== null && (
              <div className="mb-3">
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div 
                    className={`h-1.5 bg-${tile?.color} rounded-full transition-all duration-500`}
                    style={{ width: `${tile?.progress}%` }}
                  />
                </div>
              </div>
            )}
            
            <Button 
              variant="ghost" 
              size="sm" 
              fullWidth
              className="text-xs group-hover:bg-muted transition-colors duration-200"
            >
              {tile?.action}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickAccessTiles;