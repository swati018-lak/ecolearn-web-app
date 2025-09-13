import React from 'react';


const NotificationBadge = ({ 
  count = 0, 
  type = 'default', 
  size = 'default',
  className = "",
  onClick 
}) => {
  if (count === 0) return null;

  const sizeClasses = {
    sm: 'w-2 h-2 text-xs',
    default: 'w-3 h-3 text-xs',
    lg: 'w-4 h-4 text-sm'
  };

  const typeClasses = {
    default: 'bg-accent text-accent-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    error: 'bg-error text-error-foreground'
  };

  const displayCount = count > 99 ? '99+' : count?.toString();

  return (
    <div 
      className={`
        absolute -top-1 -right-1 
        ${sizeClasses?.[size]} 
        ${typeClasses?.[type]}
        rounded-full flex items-center justify-center
        font-bold cursor-pointer transition-smooth
        hover:scale-110 animate-pulse
        ${className}
      `}
      onClick={onClick}
    >
      {count > 0 && (
        <span className="leading-none">
          {size === 'sm' && count > 9 ? '•' : displayCount}
        </span>
      )}
    </div>
  );
};

export default NotificationBadge;