import React from 'react';

import Button from '../../../components/ui/Button';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange, className = "" }) => {
  const getCategoryIcon = (category) => {
    const icons = {
      'All': 'Grid3X3',
      'Climate Change': 'Thermometer',
      'Renewable Energy': 'Zap',
      'Water Conservation': 'Droplets',
      'Waste Management': 'Recycle',
      'Biodiversity': 'Leaf',
      'Air Pollution': 'Wind',
      'Sustainable Living': 'Home',
      'Forest Conservation': 'Trees'
    };
    return icons?.[category] || 'HelpCircle';
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      <h3 className="font-heading font-semibold text-lg mb-4">Categories</h3>
      <div className="space-y-2">
        {categories?.map((category) => (
          <Button
            key={category?.name}
            variant={selectedCategory === category?.name ? "default" : "ghost"}
            fullWidth
            onClick={() => onCategoryChange(category?.name)}
            iconName={getCategoryIcon(category?.name)}
            iconPosition="left"
            iconSize={16}
            className="justify-start transition-smooth"
          >
            <span className="flex-1 text-left">{category?.name}</span>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {category?.count}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;