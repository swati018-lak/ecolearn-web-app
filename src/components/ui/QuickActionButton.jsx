import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

import Button from './Button';

const QuickActionButton = ({ className = "" }) => {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  const getContextualAction = () => {
    switch (location?.pathname) {
      case '/student-dashboard':
        return { 
          icon: 'Play', 
          label: 'Start Learning', 
          action: () => console.log('Navigate to lessons'),
          color: 'primary'
        };
      case '/interactive-lessons':
        return { 
          icon: 'BookOpen', 
          label: 'Continue Lesson', 
          action: () => console.log('Continue current lesson'),
          color: 'primary'
        };
      case '/quiz-center':
        return { 
          icon: 'Brain', 
          label: 'Take Quiz', 
          action: () => console.log('Start quiz'),
          color: 'secondary'
        };
      case '/leaderboards':
        return { 
          icon: 'Trophy', 
          label: 'Join Challenge', 
          action: () => console.log('Join challenge'),
          color: 'accent'
        };
      case '/student-profile':
        return { 
          icon: 'Settings', 
          label: 'Edit Profile', 
          action: () => console.log('Edit profile'),
          color: 'muted'
        };
      default:
        return { 
          icon: 'Plus', 
          label: 'Quick Action', 
          action: () => console.log('Default action'),
          color: 'primary'
        };
    }
  };

  const contextAction = getContextualAction();

  return (
    <div className={`fixed bottom-6 right-6 z-40 ${className}`}>
      <div className="relative">
        {/* Main Action Button */}
        <Button
          variant="default"
          size={isExpanded ? "default" : "icon"}
          className={`
            shadow-elevation-3 transition-all duration-300 ease-out
            ${isExpanded ? 'px-4 py-2' : 'w-14 h-14 rounded-full'}
            hover:scale-105 active:scale-95
          `}
          onClick={() => {
            if (isExpanded) {
              contextAction?.action();
              setIsExpanded(false);
            } else {
              setIsExpanded(true);
              setTimeout(() => setIsExpanded(false), 3000); // Auto-collapse after 3s
            }
          }}
          iconName={contextAction?.icon}
          iconPosition={isExpanded ? "left" : undefined}
          iconSize={isExpanded ? 16 : 24}
        >
          {isExpanded && contextAction?.label}
        </Button>

        {/* Floating Animation */}
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-75 pointer-events-none" />
      </div>
    </div>
  );
};

export default QuickActionButton;