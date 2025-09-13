import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-6 mb-8">
      {/* Logo and Brand */}
      <div className="flex items-center justify-center space-x-3">
        <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-elevation-2">
          <Icon name="Leaf" size={28} color="white" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-3xl text-foreground">EcoLearn</h1>
          <p className="font-caption text-sm text-primary font-medium">Environmental Education Platform</p>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h2 className="font-heading font-semibold text-2xl text-foreground">
          Welcome Back!
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Sign in to continue your environmental learning journey and track your eco-impact.
        </p>
      </div>

      {/* Environmental Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-full mb-2 mx-auto">
            <Icon name="TreePine" size={16} color="var(--color-success)" />
          </div>
          <p className="font-data text-sm font-semibold text-success">50K+</p>
          <p className="font-caption text-xs text-muted-foreground">Trees Planted</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-secondary/10 rounded-full mb-2 mx-auto">
            <Icon name="Users" size={16} color="var(--color-secondary)" />
          </div>
          <p className="font-data text-sm font-semibold text-secondary">25K+</p>
          <p className="font-caption text-xs text-muted-foreground">Students</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-full mb-2 mx-auto">
            <Icon name="Award" size={16} color="var(--color-accent)" />
          </div>
          <p className="font-data text-sm font-semibold text-accent">1M+</p>
          <p className="font-caption text-xs text-muted-foreground">Eco-Points</p>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;