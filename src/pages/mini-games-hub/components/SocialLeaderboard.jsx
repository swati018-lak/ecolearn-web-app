import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SocialLeaderboard = () => {
  const friends = [
    {
      id: 1,
      name: 'Priya Sharma',
      avatar: null,
      score: 4250,
      rank: 1,
      change: '+2'
    },
    {
      id: 2,
      name: 'Rahul Kumar',
      avatar: null,
      score: 3890,
      rank: 2,
      change: '+1'
    },
    {
      id: 3,
      name: 'You',
      avatar: null,
      score: 3650,
      rank: 3,
      change: '-1',
      isCurrentUser: true
    },
    {
      id: 4,
      name: 'Ananya Singh',
      avatar: null,
      score: 3420,
      rank: 4,
      change: '0'
    }
  ];

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'text-warning';
      case 2: return 'text-muted-foreground';
      case 3: return 'text-accent';
      default: return 'text-muted-foreground';
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return 'Crown';
      case 2: return 'Medal';
      case 3: return 'Award';
      default: return null;
    }
  };

  const getChangeColor = (change) => {
    if (change?.startsWith('+')) return 'text-success';
    if (change?.startsWith('-')) return 'text-destructive';
    return 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Friend Rankings</h3>
        </div>
        <Button variant="ghost" size="sm">
          <Icon name="MoreHorizontal" size={16} />
        </Button>
      </div>

      <div className="space-y-3">
        {friends?.map((friend, index) => (
          <div 
            key={friend?.id} 
            className={`flex items-center space-x-3 p-2 rounded-lg transition-colors duration-200 ${
              friend?.isCurrentUser ? 'bg-primary/5 border border-primary/20' : 'hover:bg-muted/50'
            }`}
          >
            {/* Rank */}
            <div className="flex items-center justify-center w-6">
              {getRankIcon(friend?.rank) ? (
                <Icon name={getRankIcon(friend?.rank)} size={16} color={`var(--color-${friend?.rank === 1 ? 'warning' : friend?.rank === 2 ? 'muted-foreground' : 'accent'})`} />
              ) : (
                <span className={`text-sm font-semibold ${getRankColor(friend?.rank)}`}>
                  #{friend?.rank}
                </span>
              )}
            </div>

            {/* Avatar */}
            <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
              <Icon name="User" size={14} color="var(--color-primary)" />
            </div>

            {/* Name and Score */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium truncate ${friend?.isCurrentUser ? 'text-primary' : 'text-foreground'}`}>
                  {friend?.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {friend?.score?.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Change */}
            <div className={`text-xs font-medium ${getChangeColor(friend?.change)}`}>
              {friend?.change !== '0' && (
                <Icon 
                  name={friend?.change?.startsWith('+') ? 'TrendingUp' : 'TrendingDown'} 
                  size={10} 
                  className="inline mr-1" 
                />
              )}
              {friend?.change !== '0' ? friend?.change : '—'}
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" fullWidth size="sm" className="mt-4">
        <Icon name="Trophy" size={14} className="mr-2" />
        View Full Leaderboard
      </Button>
    </div>
  );
};

export default SocialLeaderboard;