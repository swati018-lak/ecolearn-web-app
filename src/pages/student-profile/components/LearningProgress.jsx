import React from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const LearningProgress = ({ progressData }) => {
  const subjectColors = ['#2D7D32', '#1565C0', '#FF8F00', '#D32F2F', '#7B1FA2'];

  return (
    <div className="space-y-6">
      {/* Overall Progress Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
          <Icon name="BookOpen" size={24} color="var(--color-primary)" className="mx-auto mb-2" />
          <div className="font-data text-2xl font-bold text-primary">{progressData?.lessonsCompleted}</div>
          <div className="font-caption text-xs text-muted-foreground">Lessons Completed</div>
        </div>
        
        <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
          <Icon name="Brain" size={24} color="var(--color-secondary)" className="mx-auto mb-2" />
          <div className="font-data text-2xl font-bold text-secondary">{progressData?.quizzesCompleted}</div>
          <div className="font-caption text-xs text-muted-foreground">Quizzes Completed</div>
        </div>
        
        <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
          <Icon name="Target" size={24} color="var(--color-success)" className="mx-auto mb-2" />
          <div className="font-data text-2xl font-bold text-success">{progressData?.averageScore}%</div>
          <div className="font-caption text-xs text-muted-foreground">Average Score</div>
        </div>
        
        <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
          <Icon name="Flame" size={24} color="var(--color-warning)" className="mx-auto mb-2" />
          <div className="font-data text-2xl font-bold text-warning">{progressData?.currentStreak}</div>
          <div className="font-caption text-xs text-muted-foreground">Day Streak</div>
        </div>
      </div>
      {/* Subject-wise Performance */}
      <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="BarChart3" size={20} />
          Subject-wise Performance
        </h3>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={progressData?.subjectPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="subject" 
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="score" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Knowledge Areas Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Icon name="PieChart" size={20} />
            Knowledge Areas
          </h3>
          
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={progressData?.knowledgeAreas}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {progressData?.knowledgeAreas?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={subjectColors?.[index % subjectColors?.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 space-y-2">
            {progressData?.knowledgeAreas?.map((area, index) => (
              <div key={area?.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: subjectColors?.[index % subjectColors?.length] }}
                  />
                  <span className="text-sm text-foreground">{area?.name}</span>
                </div>
                <span className="font-data text-sm font-medium text-muted-foreground">
                  {area?.value}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Icon name="Activity" size={20} />
            Recent Activities
          </h3>
          
          <div className="space-y-3">
            {progressData?.recentActivities?.map((activity) => (
              <div key={activity?.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon 
                    name={activity?.type === 'lesson' ? 'BookOpen' : 'Brain'} 
                    size={16} 
                    color="var(--color-primary)" 
                  />
                </div>
                
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity?.title}</p>
                  <p className="text-xs text-muted-foreground">{activity?.subject}</p>
                </div>
                
                <div className="text-right">
                  <div className="font-data text-sm font-medium text-success">
                    {activity?.score}%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(activity.completedAt)?.toLocaleDateString('en-IN')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningProgress;