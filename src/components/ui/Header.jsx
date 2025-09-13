import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Dashboard', path: '/student-dashboard', icon: 'Home' },
    { label: 'Learn', path: '/interactive-lessons', icon: 'BookOpen' },
    { label: 'Quiz', path: '/quiz-center', icon: 'Brain' },
    { label: 'Compete', path: '/leaderboards', icon: 'Trophy' },
    { label: 'Profile', path: '/student-profile', icon: 'User' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location?.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-elevation-1">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="Leaf" size={20} color="white" />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">EcoLearn</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant={isActive(item?.path) ? "default" : "ghost"}
              size="sm"
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="transition-smooth"
            >
              {item?.label}
            </Button>
          ))}
        </nav>

        {/* User Progress & Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Progress Indicator */}
          <div className="flex items-center space-x-2 px-3 py-1 bg-muted rounded-full">
            <Icon name="Zap" size={16} color="var(--color-accent)" />
            <span className="font-data text-sm font-medium text-muted-foreground">1,250 pts</span>
          </div>
          
          {/* Level Badge */}
          <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 rounded-full">
            <Icon name="Star" size={14} color="var(--color-success)" />
            <span className="font-caption text-xs font-medium text-success">Level 5</span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <Button variant="ghost" size="icon">
              <Icon name="Bell" size={18} />
            </Button>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-accent-foreground">3</span>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
        </Button>
      </div>
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="px-4 py-2 space-y-1">
            {navigationItems?.map((item) => (
              <Button
                key={item?.path}
                variant={isActive(item?.path) ? "default" : "ghost"}
                fullWidth
                onClick={() => handleNavigation(item?.path)}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={16}
                className="justify-start transition-smooth"
              >
                {item?.label}
              </Button>
            ))}
            
            {/* Mobile Progress */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Zap" size={16} color="var(--color-accent)" />
                <span className="font-data text-sm font-medium">1,250 pts</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={14} color="var(--color-success)" />
                <span className="font-caption text-xs font-medium text-success">Level 5</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;