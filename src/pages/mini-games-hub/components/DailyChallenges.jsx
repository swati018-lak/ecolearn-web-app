import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const DailyChallenges = () => {
  const challenges = [
    {
      id: 1,
      title: 'Recycle Master',
      description: 'Sort 100 items correctly in Recycling Sorter',
      reward: 150,
      timeLeft: '14h 23m',
      progress: 75,
      type: 'daily'
    },
    {
      id: 2,
      title: 'Energy Saver',
      description: 'Complete Energy Puzzle without hints',
      reward: 100,
      timeLeft: '2d 5h',
      progress: 0,
      type: 'weekly'
    }
  ];

  const getChallengeIcon = (type) => {
    return type === 'daily' ? 'Calendar' : 'CalendarDays';
  };

  const getChallengeColor = (type) => {
    return type === 'daily' ? 'warning' : 'secondary';
  };

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Target" size={20} color="var(--color-primary)" />
        <h3 className="text-lg font-semibold text-foreground">Daily Challenges</h3>
      </div>

      <div className="space-y-4">
        {challenges?.map((challenge) => (
          <div key={challenge?.id} className="border border-border rounded-lg p-3">
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 bg-${getChallengeColor(challenge?.type)}/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Icon name={getChallengeIcon(challenge?.type)} size={16} color={`var(--color-${getChallengeColor(challenge?.type)})`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-semibold text-foreground truncate">{challenge?.title}</h4>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} color="var(--color-accent)" />
                    <span className="text-xs font-medium text-accent">+{challenge?.reward}</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {challenge?.description}
                </p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    <Icon name="Clock" size={10} className="inline mr-1" />
                    {challenge?.timeLeft} left
                  </span>
                  <span className="text-muted-foreground">{challenge?.progress}%</span>
                </div>
                
                <div className="w-full bg-muted rounded-full h-1 mt-1">
                  <div 
                    className={`h-1 bg-${getChallengeColor(challenge?.type)} rounded-full transition-all duration-500`}
                    style={{ width: `${challenge?.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" fullWidth size="sm" className="mt-4">
        <Icon name="Plus" size={14} className="mr-2" />
        View All Challenges
      </Button>
    </div>
  );
};

export default DailyChallenges;