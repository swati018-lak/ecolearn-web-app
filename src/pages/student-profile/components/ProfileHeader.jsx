import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProfileHeader = ({ student }) => {
  return (
    <div className="bg-gradient-to-br from-primary/10 via-success/5 to-accent/10 rounded-xl p-6 mb-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
        {/* Avatar and Basic Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-4 border-white shadow-elevation-2">
              <Image 
                src={student?.avatar} 
                alt={student?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-success rounded-full flex items-center justify-center border-2 border-white">
              <Icon name="Leaf" size={16} color="white" />
            </div>
          </div>
          
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">{student?.name}</h1>
            <p className="text-muted-foreground mb-2">{student?.school} • Class {student?.class}</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 px-3 py-1 bg-success/10 rounded-full">
                <Icon name="Star" size={14} color="var(--color-success)" />
                <span className="font-caption text-sm font-semibold text-success">Level {student?.level}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Zap" size={16} color="var(--color-accent)" />
                <span className="font-data text-lg font-bold text-accent">{student?.ecoPoints?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Environmental Impact Summary */}
        <div className="flex-1 lg:ml-8">
          <h3 className="text-lg font-semibold text-foreground mb-3">Environmental Impact</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/50 rounded-lg p-4 text-center">
              <Icon name="TreePine" size={24} color="var(--color-success)" className="mx-auto mb-2" />
              <div className="font-data text-xl font-bold text-success">{student?.impact?.treesPlanted}</div>
              <div className="font-caption text-xs text-muted-foreground">Trees Planted</div>
            </div>
            
            <div className="bg-white/50 rounded-lg p-4 text-center">
              <Icon name="Recycle" size={24} color="var(--color-secondary)" className="mx-auto mb-2" />
              <div className="font-data text-xl font-bold text-secondary">{student?.impact?.wasteReduced}kg</div>
              <div className="font-caption text-xs text-muted-foreground">Waste Reduced</div>
            </div>
            
            <div className="bg-white/50 rounded-lg p-4 text-center">
              <Icon name="Zap" size={24} color="var(--color-warning)" className="mx-auto mb-2" />
              <div className="font-data text-xl font-bold text-warning">{student?.impact?.energySaved}kWh</div>
              <div className="font-caption text-xs text-muted-foreground">Energy Saved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;