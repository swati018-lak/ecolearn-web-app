import React, { useEffect, useState } from 'react';
import Button from '../../../components/ui/Button'; // Corrected path
import Icon from '../../../components/AppIcon'; // Corrected path

const EducationalTooltip = ({ content, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div className={`fixed inset-0 flex items-center justify-center z-40 transition-opacity duration-300 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    }`}>
      <div className="absolute inset-0 bg-black/20" onClick={handleClose} />
      
      <div className={`relative bg-white rounded-lg shadow-xl border-2 border-primary/20 max-w-md mx-4 transform transition-all duration-300 ${
        isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
      }`}>
        {/* Tooltip Header */}
        <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Icon name="Lightbulb" size={20} color="white" />
              </div>
              <h3 className="text-lg font-semibold text-white">Did You Know?</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-white hover:bg-white/20 p-1"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>

        {/* Tooltip Content */}
        <div className="p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="BookOpen" size={24} color="var(--color-primary)" />
            </div>
            <div className="flex-1">
              <p className="text-gray-700 leading-relaxed">{content}</p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={16} color="var(--color-warning)" />
              <span className="text-sm text-gray-600">+5 eco-points for learning!</span>
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={handleClose}
              iconName="Check"
              iconPosition="left"
              iconSize={14}
            >
              Got it!
            </Button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-2 left-8 w-4 h-4 bg-primary rotate-45" />
        <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full" />
        <div className="absolute top-6 right-6 w-1 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  );
};

export default EducationalTooltip;