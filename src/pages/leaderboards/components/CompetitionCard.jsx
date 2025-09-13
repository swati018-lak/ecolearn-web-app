import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CompetitionCard = ({ competition, onJoin, onViewDetails }) => {
  const getTimeRemaining = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end - now;
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'var(--color-success)';
      case 'upcoming': return 'var(--color-accent)';
      case 'ended': return 'var(--color-muted-foreground)';
      default: return 'var(--color-primary)';
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
            <Icon name={competition?.icon} size={24} color="var(--color-primary)" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-heading text-lg font-bold text-foreground mb-1">
              {competition?.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">
              {competition?.description}
            </p>
            
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Users" size={12} />
                <span>{competition?.participants} participants</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={12} />
                <span>{competition?.duration}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${competition?.status === 'active' ? 'bg-success/10 text-success' : ''}
            ${competition?.status === 'upcoming' ? 'bg-accent/10 text-accent' : ''}
            ${competition?.status === 'ended' ? 'bg-muted text-muted-foreground' : ''}
          `}>
            {competition?.status?.charAt(0)?.toUpperCase() + competition?.status?.slice(1)}
          </div>
        </div>
      </div>
      {/* Progress Bar */}
      {competition?.progress && (
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">{competition?.progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all duration-500"
              style={{ width: `${competition?.progress}%` }}
            />
          </div>
        </div>
      )}
      {/* Rewards */}
      <div className="mb-4">
        <h4 className="font-heading text-sm font-semibold text-foreground mb-2">Rewards</h4>
        <div className="flex flex-wrap gap-2">
          {competition?.rewards?.map((reward, index) => (
            <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-accent/10 rounded-full">
              <Icon name="Gift" size={12} color="var(--color-accent)" />
              <span className="text-xs font-medium text-accent">{reward}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Timer */}
      {competition?.endDate && (
        <div className="mb-4 p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Clock" size={16} color="var(--color-warning)" />
            <span className="font-data text-sm font-bold text-warning">
              {getTimeRemaining(competition?.endDate)}
            </span>
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex items-center space-x-3">
        {competition?.status === 'active' && !competition?.isJoined && (
          <Button
            variant="default"
            fullWidth
            onClick={() => onJoin(competition?.id)}
            iconName="UserPlus"
            iconPosition="left"
            iconSize={16}
          >
            Join Competition
          </Button>
        )}
        
        {competition?.isJoined && (
          <Button
            variant="success"
            fullWidth
            disabled
            iconName="Check"
            iconPosition="left"
            iconSize={16}
          >
            Joined
          </Button>
        )}
        
        {competition?.status === 'upcoming' && (
          <Button
            variant="outline"
            fullWidth
            onClick={() => onViewDetails(competition?.id)}
            iconName="Eye"
            iconPosition="left"
            iconSize={16}
          >
            View Details
          </Button>
        )}
        
        {competition?.status === 'ended' && (
          <Button
            variant="ghost"
            fullWidth
            onClick={() => onViewDetails(competition?.id)}
            iconName="BarChart"
            iconPosition="left"
            iconSize={16}
          >
            View Results
          </Button>
        )}
      </div>
    </div>
  );
};

export default CompetitionCard;