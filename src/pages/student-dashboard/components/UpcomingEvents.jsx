import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingEvents = ({ events }) => {
  const getEventIcon = (type) => {
    switch (type) {
      case 'challenge': return 'Target';
      case 'competition': return 'Trophy';
      case 'webinar': return 'Video';
      case 'workshop': return 'Users';
      case 'deadline': return 'Clock';
      default: return 'Calendar';
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'challenge': return 'success';
      case 'competition': return 'accent';
      case 'webinar': return 'secondary';
      case 'workshop': return 'primary';
      case 'deadline': return 'warning';
      default: return 'muted';
    }
  };

  const formatEventDate = (date) => {
    const eventDate = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow?.setDate(tomorrow?.getDate() + 1);

    if (eventDate?.toDateString() === today?.toDateString()) {
      return 'Today';
    } else if (eventDate?.toDateString() === tomorrow?.toDateString()) {
      return 'Tomorrow';
    } else {
      return eventDate?.toLocaleDateString('en-IN', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Upcoming Events</h2>
        <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {events?.map((event, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors duration-200">
            <div className={`w-10 h-10 bg-${getEventColor(event?.type)}/10 rounded-full flex items-center justify-center flex-shrink-0`}>
              <Icon 
                name={getEventIcon(event?.type)} 
                size={16} 
                color={`var(--color-${getEventColor(event?.type)})`} 
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-foreground">{event?.title}</h3>
              <p className="text-xs text-muted-foreground">{event?.description}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`text-xs font-medium text-${getEventColor(event?.type)}`}>
                  {formatEventDate(event?.date)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(event.date)?.toLocaleTimeString('en-IN', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm"
              iconName="ArrowRight"
              iconPosition="right"
              iconSize={12}
              className="text-xs"
            >
              Join
            </Button>
          </div>
        ))}
      </div>
      {events?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Calendar" size={32} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No upcoming events</p>
          <p className="text-xs text-muted-foreground">Check back later for new challenges and activities!</p>
        </div>
      )}
    </div>
  );
};

export default UpcomingEvents;