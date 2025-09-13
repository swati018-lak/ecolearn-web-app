import React from 'react';
import Icon from '../../../components/AppIcon';

const ImpactSummary = ({ impactData }) => {
  const impacts = [
    {
      icon: 'TreePine',
      label: 'Trees Planted',
      value: impactData?.treesPlanted,
      unit: 'trees',
      color: 'success',
      bgColor: 'bg-success/10'
    },
    {
      icon: 'Recycle',
      label: 'Waste Reduced',
      value: impactData?.wasteReduced,
      unit: 'kg',
      color: 'primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: 'Zap',
      label: 'Energy Saved',
      value: impactData?.energySaved,
      unit: 'kWh',
      color: 'accent',
      bgColor: 'bg-accent/10'
    },
    {
      icon: 'Droplets',
      label: 'Water Conserved',
      value: impactData?.waterConserved,
      unit: 'liters',
      color: 'secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border mb-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Globe" size={20} color="var(--color-primary)" />
        <h2 className="text-lg font-semibold text-foreground">Your Environmental Impact</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {impacts?.map((impact, index) => (
          <div key={index} className="text-center">
            <div className={`w-12 h-12 ${impact?.bgColor} rounded-full flex items-center justify-center mx-auto mb-2`}>
              <Icon name={impact?.icon} size={20} color={`var(--color-${impact?.color})`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{impact?.value}</p>
            <p className="text-xs text-muted-foreground">{impact?.unit}</p>
            <p className="text-sm font-medium text-foreground mt-1">{impact?.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-muted rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon name="Sparkles" size={16} color="var(--color-accent)" />
          <p className="text-sm text-foreground">
            <span className="font-semibold">Amazing work!</span> Your actions have made a real difference to our planet.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImpactSummary;