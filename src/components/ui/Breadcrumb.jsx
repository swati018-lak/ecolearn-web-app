import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Breadcrumb = ({ className = "" }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
  
  // Don't show breadcrumbs for root level pages
  if (pathSegments?.length <= 1) return null;

  const getBreadcrumbItems = () => {
    const items = [
      { label: 'Dashboard', path: '/student-dashboard', icon: 'Home' }
    ];

    pathSegments?.forEach((segment, index) => {
      const path = '/' + pathSegments?.slice(0, index + 1)?.join('/');
      
      switch (segment) {
        case 'interactive-lessons':
          items?.push({ label: 'Interactive Lessons', path, icon: 'BookOpen' });
          break;
        case 'quiz-center':
          items?.push({ label: 'Quiz Center', path, icon: 'Brain' });
          break;
        case 'leaderboards':
          items?.push({ label: 'Leaderboards', path, icon: 'Trophy' });
          break;
        case 'student-profile':
          items?.push({ label: 'Profile', path, icon: 'User' });
          break;
        case 'lesson':
          items?.push({ label: 'Lesson Details', path, icon: 'FileText' });
          break;
        case 'quiz':
          items?.push({ label: 'Quiz Session', path, icon: 'HelpCircle' });
          break;
        default:
          // Capitalize and format segment
          const label = segment?.split('-')?.map(word => 
            word?.charAt(0)?.toUpperCase() + word?.slice(1)
          )?.join(' ');
          items?.push({ label, path, icon: 'ChevronRight' });
      }
    });

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  return (
    <nav className={`flex items-center space-x-1 text-sm ${className}`} aria-label="Breadcrumb">
      {breadcrumbItems?.map((item, index) => (
        <div key={item?.path} className="flex items-center">
          {index > 0 && (
            <Icon 
              name="ChevronRight" 
              size={14} 
              color="var(--color-muted-foreground)" 
              className="mx-1" 
            />
          )}
          
          {index === breadcrumbItems?.length - 1 ? (
            // Current page - not clickable
            (<div className="flex items-center space-x-1 text-foreground font-medium">
              <Icon name={item?.icon} size={14} />
              <span>{item?.label}</span>
            </div>)
          ) : (
            // Clickable breadcrumb
            (<Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={14}
              className="h-auto p-1 text-muted-foreground hover:text-foreground transition-smooth"
            >
              {item?.label}
            </Button>)
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumb;