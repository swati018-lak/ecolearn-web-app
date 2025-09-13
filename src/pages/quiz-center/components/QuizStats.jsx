import React from 'react';
import Icon from '../../../components/AppIcon';

const QuizStats = ({ stats, className = "" }) => {
  const statItems = [
    {
      label: 'Quizzes Completed',
      value: stats?.completed,
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      label: 'Total Points Earned',
      value: stats?.totalPoints?.toLocaleString(),
      icon: 'Zap',
      color: 'accent'
    },
    {
      label: 'Average Score',
      value: `${stats?.averageScore}%`,
      icon: 'Target',
      color: 'primary'
    },
    {
      label: 'Current Streak',
      value: stats?.streak,
      icon: 'Flame',
      color: 'warning'
    }
  ];

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      <h3 className="font-heading font-semibold text-lg mb-6">Your Quiz Statistics</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems?.map((item, index) => (
          <div key={index} className="text-center p-4 bg-muted/30 rounded-lg">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 bg-${item?.color}/10`}>
              <Icon name={item?.icon} size={24} color={`var(--color-${item?.color})`} />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{item?.value}</div>
            <div className="text-xs text-muted-foreground">{item?.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizStats;