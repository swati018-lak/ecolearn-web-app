import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ChallengeHistory = ({ challenges }) => {
  const getStatusIcon = (status) => {
    const iconMap = {
      'completed': 'CheckCircle',
      'ongoing': 'Clock',
      'pending': 'AlertCircle',
      'verified': 'Shield'
    };
    return iconMap?.[status] || 'Circle';
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'completed': 'var(--color-success)',
      'ongoing': 'var(--color-warning)',
      'pending': 'var(--color-muted-foreground)',
      'verified': 'var(--color-primary)'
    };
    return colorMap?.[status] || 'var(--color-muted-foreground)';
  };

  return (
    <div className="space-y-4">
      {challenges?.map((challenge) => (
        <div 
          key={challenge?.id}
          className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Challenge Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-foreground">{challenge?.title}</h4>
                <div className="flex items-center gap-1">
                  <Icon 
                    name={getStatusIcon(challenge?.status)} 
                    size={16} 
                    color={getStatusColor(challenge?.status)} 
                  />
                  <span 
                    className="font-caption text-sm capitalize"
                    style={{ color: getStatusColor(challenge?.status) }}
                  >
                    {challenge?.status}
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3">{challenge?.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Icon name="Calendar" size={12} />
                  <span>{new Date(challenge.completedAt || challenge.startedAt)?.toLocaleDateString('en-IN')}</span>
                </div>
                
                {challenge?.points && (
                  <div className="flex items-center gap-1">
                    <Icon name="Zap" size={12} color="var(--color-accent)" />
                    <span className="font-data font-medium text-accent">+{challenge?.points}</span>
                  </div>
                )}
                
                {challenge?.category && (
                  <div className="flex items-center gap-1">
                    <Icon name="Tag" size={12} />
                    <span>{challenge?.category}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Evidence Photo */}
            {challenge?.evidencePhoto && (
              <div className="w-full sm:w-24 h-24 rounded-lg overflow-hidden border border-border">
                <Image 
                  src={challenge?.evidencePhoto} 
                  alt={`Evidence for ${challenge?.title}`}
                  className="w-full h-full object-cover hover:scale-105 transition-smooth cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Verification Status */}
          {challenge?.verificationNote && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-start gap-2">
                <Icon name="MessageSquare" size={14} color="var(--color-muted-foreground)" />
                <div>
                  <p className="text-sm text-muted-foreground">{challenge?.verificationNote}</p>
                  {challenge?.verifiedBy && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Verified by {challenge?.verifiedBy}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChallengeHistory;