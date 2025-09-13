import React from 'react';
import Icon from '../../../components/AppIcon';


const WelcomeSection = ({ studentName, currentTime }) => {
  const getGreeting = () => {
    const hour = currentTime?.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getMotivationalMessage = () => {
    const messages = [
      "Ready to make a difference today?",
      "Every small action creates a big impact!",
      "Let\'s continue your eco-journey!",
      "Time to level up your environmental knowledge!"
    ];
    return messages?.[Math.floor(Math.random() * messages?.length)];
  };

  return (
    <div className="bg-gradient-to-r from-primary to-success rounded-xl p-6 text-white shadow-elevation-2 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Icon name="Leaf" size={24} color="white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                {getGreeting()}, {studentName}!
              </h1>
              <p className="text-white/90 text-sm">
                {getMotivationalMessage()}
              </p>
            </div>
          </div>
        </div>
        
        <div className="hidden md:block">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
            <Icon name="TreePine" size={32} color="white" />
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center space-x-6 text-sm">
        <div className="flex items-center space-x-1">
          <Icon name="Calendar" size={16} color="white" />
          <span>{currentTime?.toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Clock" size={16} color="white" />
          <span>{currentTime?.toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;