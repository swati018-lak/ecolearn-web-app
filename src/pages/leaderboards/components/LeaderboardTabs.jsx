import React from 'react';
import Button from '../../../components/ui/Button';

const LeaderboardTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'individual', label: 'Individual', icon: 'User' },
    { id: 'class', label: 'Class', icon: 'Users' },
    { id: 'school', label: 'School', icon: 'School' },
    { id: 'inter-school', label: 'Inter-School', icon: 'Trophy' }
  ];

  return (
    <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg">
      {tabs?.map((tab) => (
        <Button
          key={tab?.id}
          variant={activeTab === tab?.id ? "default" : "ghost"}
          size="sm"
          onClick={() => onTabChange(tab?.id)}
          iconName={tab?.icon}
          iconPosition="left"
          iconSize={16}
          className="flex-1 min-w-0 transition-smooth"
        >
          <span className="truncate">{tab?.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default LeaderboardTabs;