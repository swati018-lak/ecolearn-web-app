import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon'; // Corrected path

const AchievementNotification = ({ achievement, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      const unmountTimer = setTimeout(onClose, 300);
      return () => clearTimeout(unmountTimer);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 right-4 z-50 transform transition-all duration-300 ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className="bg-gradient-to-r from-warning to-accent rounded-lg shadow-xl border border-warning/20 p-4 max-w-sm">
        {/* Achievement Header */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Icon name="Trophy" size={24} color="white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Achievement Unlocked!</h3>
            <p className="text-white/80 text-sm">{achievement?.title || 'Great Job!'}</p>
          </div>
        </div>

        {/* Achievement Details */}
        <div className="bg-white/10 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={16} color="white" />
              <span className="text-white text-sm font-medium">
                {achievement?.description || 'You completed an important milestone!'}
              </span>
            </div>
            <div className="text-white font-bold text-sm">
              +{achievement?.points || 25}
            </div>
          </div>
          
          {achievement?.ecoPoints && (
            <div className="flex items-center space-x-2 mt-2">
              <Icon name="Leaf" size={16} color="white" />
              <span className="text-white text-sm">
                +{achievement?.ecoPoints} eco-points
              </span>
            </div>
          )}
        </div>

        {/* Animated Stars */}
        <div className="absolute -top-1 -right-1">
          <div className="animate-bounce">
            <Icon name="Sparkles" size={20} color="var(--color-warning)" />
          </div>
        </div>
        <div className="absolute top-2 -left-1">
          <div className="animate-pulse">
            <Icon name="Star" size={16} color="var(--color-warning)" />
          </div>
        </div>

        {/* Progress Bar Animation */}
        <div className="mt-3">
          <div className="w-full bg-white/20 rounded-full h-1">
            <div className="h-1 bg-white rounded-full animate-pulse" style={{ width: '100%' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementNotification;