import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementShowcase = ({ achievements, onViewAll }) => {
  const recentAchievements = [
    {
      id: 1,
      type: 'badge',
      title: 'Eco Warrior',
      description: 'Completed 50 environmental challenges',
      student: {
        name: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        school: 'Green Valley School'
      },
      timestamp: new Date(Date.now() - 300000),
      icon: 'Shield',
      color: 'var(--color-success)'
    },
    {
      id: 2,
      type: 'milestone',
      title: '1000 Eco-Points',
      description: 'Reached the sustainability milestone',
      student: {
        name: 'Arjun Patel',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        school: 'Eco International'
      },
      timestamp: new Date(Date.now() - 600000),
      icon: 'Target',
      color: 'var(--color-accent)'
    },
    {
      id: 3,
      type: 'challenge',
      title: 'Tree Planting Champion',
      description: 'Planted 25 trees this month',
      student: {
        name: 'Sneha Reddy',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        school: 'Nature Academy'
      },
      timestamp: new Date(Date.now() - 900000),
      icon: 'TreePine',
      color: 'var(--color-primary)'
    },
    {
      id: 4,
      type: 'streak',
      title: '30-Day Streak',
      description: 'Consistent daily eco-activities',
      student: {
        name: 'Rahul Kumar',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        school: 'Sustainable Future School'
      },
      timestamp: new Date(Date.now() - 1200000),
      icon: 'Flame',
      color: 'var(--color-warning)'
    }
  ];

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Star" size={24} color="var(--color-accent)" />
          <h2 className="font-heading text-xl font-bold text-foreground">
            Recent Achievements
          </h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onViewAll}
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={14}
        >
          View All
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recentAchievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-smooth"
          >
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center shadow-elevation-1">
                <Icon 
                  name={achievement?.icon} 
                  size={20} 
                  color={achievement?.color} 
                />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-foreground text-sm">
                    {achievement?.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {achievement?.description}
                  </p>
                  
                  <div className="flex items-center space-x-2 mt-2">
                    <Image
                      src={achievement?.student?.avatar}
                      alt={achievement?.student?.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-xs text-foreground truncate">
                        {achievement?.student?.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {achievement?.student?.school}
                      </p>
                    </div>
                  </div>
                </div>
                
                <span className="font-caption text-xs text-muted-foreground ml-2">
                  {formatTimeAgo(achievement?.timestamp)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Achievement Stats */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-full mx-auto mb-2">
              <Icon name="Award" size={20} color="var(--color-success)" />
            </div>
            <div className="font-data text-lg font-bold text-foreground">156</div>
            <div className="font-caption text-xs text-muted-foreground">Badges Earned</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full mx-auto mb-2">
              <Icon name="Target" size={20} color="var(--color-primary)" />
            </div>
            <div className="font-data text-lg font-bold text-foreground">89</div>
            <div className="font-caption text-xs text-muted-foreground">Milestones</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-full mx-auto mb-2">
              <Icon name="Flame" size={20} color="var(--color-accent)" />
            </div>
            <div className="font-data text-lg font-bold text-foreground">23</div>
            <div className="font-caption text-xs text-muted-foreground">Active Streaks</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-secondary/10 rounded-full mx-auto mb-2">
              <Icon name="Users" size={20} color="var(--color-secondary)" />
            </div>
            <div className="font-data text-lg font-bold text-foreground">1.2k</div>
            <div className="font-caption text-xs text-muted-foreground">Participants</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementShowcase;