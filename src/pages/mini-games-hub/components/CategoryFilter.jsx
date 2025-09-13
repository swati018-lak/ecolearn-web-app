import React from 'react';
import Button from '../../../components/ui/Button';


const CategoryFilter = ({ 
  categories, 
  difficulties, 
  selectedCategory, 
  selectedDifficulty, 
  onCategoryChange, 
  onDifficultyChange 
}) => {
  return (
    <div className="mb-6">
      {/* Categories */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <Button
              key={category?.id}
              variant={selectedCategory === category?.id ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(category?.id)}
              iconName={category?.icon}
              iconPosition="left"
              iconSize={14}
              className="transition-all duration-200"
            >
              {category?.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Difficulty Level</h3>
        <div className="flex flex-wrap gap-2">
          {difficulties?.map((difficulty) => (
            <Button
              key={difficulty?.id}
              variant={selectedDifficulty === difficulty?.id ? "default" : "outline"}
              size="sm"
              onClick={() => onDifficultyChange(difficulty?.id)}
              className="transition-all duration-200"
            >
              {difficulty?.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;