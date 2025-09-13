import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterControls = ({ 
  timePeriod, 
  onTimePeriodChange, 
  challengeFilter, 
  onChallengeFilterChange,
  achievementFilter,
  onAchievementFilterChange,
  onRefresh 
}) => {
  const timePeriodOptions = [
    { value: 'weekly', label: 'This Week' },
    { value: 'monthly', label: 'This Month' },
    { value: 'quarterly', label: 'This Quarter' },
    { value: 'all-time', label: 'All Time' }
  ];

  const challengeOptions = [
    { value: 'all', label: 'All Challenges' },
    { value: 'tree-planting', label: 'Tree Planting' },
    { value: 'waste-segregation', label: 'Waste Segregation' },
    { value: 'energy-saving', label: 'Energy Saving' },
    { value: 'water-conservation', label: 'Water Conservation' },
    { value: 'plastic-reduction', label: 'Plastic Reduction' }
  ];

  const achievementOptions = [
    { value: 'all', label: 'All Achievements' },
    { value: 'eco-warrior', label: 'Eco Warrior' },
    { value: 'green-champion', label: 'Green Champion' },
    { value: 'sustainability-expert', label: 'Sustainability Expert' },
    { value: 'climate-hero', label: 'Climate Hero' }
  ];

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
          <Select
            label="Time Period"
            options={timePeriodOptions}
            value={timePeriod}
            onChange={onTimePeriodChange}
            className="w-full"
          />
          
          <Select
            label="Challenge Type"
            options={challengeOptions}
            value={challengeFilter}
            onChange={onChallengeFilterChange}
            className="w-full"
          />
          
          <Select
            label="Achievement Category"
            options={achievementOptions}
            value={achievementFilter}
            onChange={onAchievementFilterChange}
            className="w-full"
          />
        </div>
        
        <Button
          variant="outline"
          onClick={onRefresh}
          iconName="RefreshCw"
          iconPosition="left"
          iconSize={16}
          className="w-full sm:w-auto"
        >
          Refresh
        </Button>
      </div>
    </div>
  );
};

export default FilterControls;