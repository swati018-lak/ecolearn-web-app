import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LessonSidebar = ({ 
  modules, 
  currentModuleId, 
  currentLessonId, 
  onModuleSelect, 
  onLessonSelect,
  isCollapsed,
  onToggleCollapse 
}) => {
  const [expandedModules, setExpandedModules] = useState(new Set([currentModuleId]));

  const toggleModule = (moduleId) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded?.has(moduleId)) {
      newExpanded?.delete(moduleId);
    } else {
      newExpanded?.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };

  const getProgressColor = (progress) => {
    if (progress === 100) return 'text-success';
    if (progress >= 50) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return { name: 'CheckCircle', color: 'var(--color-success)' };
      case 'in-progress': return { name: 'PlayCircle', color: 'var(--color-warning)' };
      case 'locked': return { name: 'Lock', color: 'var(--color-muted-foreground)' };
      default: return { name: 'Circle', color: 'var(--color-muted-foreground)' };
    }
  };

  if (isCollapsed) {
    return (
      <div className="w-16 bg-card border-r border-border h-full flex flex-col items-center py-4 space-y-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="mb-2"
        >
          <Icon name="ChevronRight" size={20} />
        </Button>
        {modules?.map((module) => {
          const statusIcon = getStatusIcon(module.status);
          return (
            <div
              key={module.id}
              className={`
                w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer transition-smooth
                ${currentModuleId === module.id ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}
              `}
              onClick={() => onModuleSelect(module.id)}
            >
              <Icon name={statusIcon?.name} size={16} color={currentModuleId === module.id ? 'white' : statusIcon?.color} />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="BookOpen" size={20} color="var(--color-primary)" />
          <h2 className="font-heading font-semibold text-lg">Course Modules</h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
        >
          <Icon name="ChevronLeft" size={20} />
        </Button>
      </div>
      {/* Modules List */}
      <div className="flex-1 overflow-y-auto p-2">
        {modules?.map((module) => {
          const isExpanded = expandedModules?.has(module.id);
          const isCurrentModule = currentModuleId === module.id;
          const statusIcon = getStatusIcon(module.status);

          return (
            <div key={module.id} className="mb-2">
              {/* Module Header */}
              <div
                className={`
                  p-3 rounded-lg cursor-pointer transition-smooth border
                  ${isCurrentModule 
                    ? 'bg-primary/10 border-primary/20 text-primary' :'bg-muted/50 border-transparent hover:bg-muted'
                  }
                `}
                onClick={() => {
                  toggleModule(module.id);
                  onModuleSelect(module.id);
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon name={statusIcon?.name} size={16} color={statusIcon?.color} />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{module.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {module.completedLessons}/{module.totalLessons} lessons
                        </span>
                        <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${module.progress}%` }}
                          />
                        </div>
                        <span className={`text-xs font-medium ${getProgressColor(module.progress)}`}>
                          {module.progress}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <Icon 
                    name={isExpanded ? "ChevronDown" : "ChevronRight"} 
                    size={16} 
                    className="transition-transform duration-200"
                  />
                </div>
              </div>
              {/* Lessons List */}
              {isExpanded && (
                <div className="ml-4 mt-2 space-y-1">
                  {module.lessons?.map((lesson) => {
                    const isCurrentLesson = currentLessonId === lesson?.id;
                    const lessonStatusIcon = getStatusIcon(lesson?.status);

                    return (
                      <div
                        key={lesson?.id}
                        className={`
                          p-2 rounded-md cursor-pointer transition-smooth flex items-center space-x-3
                          ${isCurrentLesson 
                            ? 'bg-primary text-primary-foreground' 
                            : 'hover:bg-muted/80'
                          }
                          ${lesson?.status === 'locked' ? 'opacity-50 cursor-not-allowed' : ''}
                        `}
                        onClick={() => lesson?.status !== 'locked' && onLessonSelect(lesson?.id)}
                      >
                        <Icon 
                          name={lessonStatusIcon?.name} 
                          size={14} 
                          color={isCurrentLesson ? 'white' : lessonStatusIcon?.color} 
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{lesson?.title}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs opacity-80">{lesson?.duration}</span>
                            {lesson?.ecoPoints > 0 && (
                              <div className="flex items-center space-x-1">
                                <Icon name="Zap" size={10} color={isCurrentLesson ? 'white' : 'var(--color-accent)'} />
                                <span className="text-xs font-medium">{lesson?.ecoPoints}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Footer Stats */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={16} color="var(--color-primary)" />
            <span className="font-medium">Overall Progress</span>
          </div>
          <span className="font-data font-semibold text-primary">
            {Math.round(modules?.reduce((acc, mod) => acc + mod?.progress, 0) / modules?.length)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default LessonSidebar;