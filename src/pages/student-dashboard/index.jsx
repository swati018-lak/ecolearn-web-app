import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import WelcomeSection from './components/WelcomeSection';
import ProgressOverview from './components/ProgressOverview';
import QuickAccessTiles from './components/QuickAccessTiles';
import ImpactSummary from './components/ImpactSummary';
import RecentActivity from './components/RecentActivity';
import UpcomingEvents from './components/UpcomingEvents';
import NotificationPanel from './components/NotificationPanel';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Mock student data
  const studentData = {
    name: "Arjun Sharma",
    ecoPoints: 1250,
    level: 5,
    nextLevelPoints: 1500,
    streak: 12,
    badges: [
      { id: 1, name: "Tree Planter", icon: "TreePine" },
      { id: 2, name: "Quiz Master", icon: "Brain" },
      { id: 3, name: "Eco Warrior", icon: "Shield" },
      { id: 4, name: "Water Saver", icon: "Droplets" },
      { id: 5, name: "Energy Efficient", icon: "Zap" }
    ]
  };

  const lessonsProgress = {
    completed: 8,
    total: 12
  };

  const impactData = {
    treesPlanted: 15,
    wasteReduced: 45,
    energySaved: 120,
    waterConserved: 850
  };

  const recentActivities = [
    {
      type: 'lesson',
      title: 'Completed: Renewable Energy Basics',
      description: 'Learned about solar and wind energy systems',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      points: 50
    },
    {
      type: 'badge',
      title: 'Earned: Water Conservation Expert',
      description: 'Completed all water-related challenges',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      points: 100
    },
    {
      type: 'challenge',
      title: 'Submitted: School Garden Project',
      description: 'Planted 5 saplings in the school garden',
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      points: 75
    },
    {
      type: 'quiz',
      title: 'Aced: Climate Change Quiz',
      description: 'Scored 95% on advanced climate topics',
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      points: 80
    },
    {
      type: 'points',
      title: 'Daily Login Bonus',
      description: 'Maintained 12-day learning streak',
      timestamp: new Date(Date.now() - 172800000), // 2 days ago
      points: 25
    }
  ];

  const upcomingEvents = [
    {
      type: 'challenge',
      title: 'Earth Day Challenge',
      description: 'Plant trees and reduce plastic usage',
      date: new Date(Date.now() + 86400000) // Tomorrow
    },
    {
      type: 'competition',
      title: 'Inter-School Eco Quiz',
      description: 'Compete with students from other schools',
      date: new Date(Date.now() + 259200000) // 3 days from now
    },
    {
      type: 'webinar',
      title: 'Climate Action Workshop',
      description: 'Learn from environmental experts',
      date: new Date(Date.now() + 432000000) // 5 days from now
    },
    {
      type: 'deadline',
      title: 'Monthly Report Submission',
      description: 'Submit your eco-activities report',
      date: new Date(Date.now() + 604800000) // 1 week from now
    }
  ];

  const notifications = [
    {
      type: 'achievement',
      title: 'New Badge Unlocked!',
      message: 'You earned the "Renewable Energy Expert" badge',
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      read: false
    },
    {
      type: 'challenge',
      title: 'Challenge Reminder',
      message: 'Don\'t forget to submit your waste reduction photos',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      read: false
    },
    {
      type: 'social',
      title: 'Friend Achievement',
      message: 'Priya completed the Water Conservation module',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      read: true
    },
    {
      type: 'update',
      title: 'New Lesson Available',
      message: 'Check out "Sustainable Transportation" in your dashboard',
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      read: true
    },
    {
      type: 'reminder',
      title: 'Streak Alert',
      message: 'Complete today\'s activity to maintain your 12-day streak',
      timestamp: new Date(Date.now() - 10800000), // 3 hours ago
      read: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Welcome Section */}
        <WelcomeSection 
          studentName={studentData?.name}
          currentTime={currentTime}
        />

        {/* Progress Overview */}
        <ProgressOverview 
          ecoPoints={studentData?.ecoPoints}
          level={studentData?.level}
          nextLevelPoints={studentData?.nextLevelPoints}
          streak={studentData?.streak}
          badges={studentData?.badges}
        />

        {/* Quick Access Tiles */}
        <QuickAccessTiles 
          lessonsProgress={lessonsProgress}
          activeQuizzes={3}
          activeChallenges={2}
          leaderboardRank={15}
        />

        {/* Environmental Impact Summary */}
        <ImpactSummary impactData={impactData} />

        {/* Two Column Layout for Activity and Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <RecentActivity activities={recentActivities} />
          <UpcomingEvents events={upcomingEvents} />
        </div>

        {/* Notifications Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <NotificationPanel notifications={notifications} />
          </div>
          
          {/* Quick Actions Sidebar */}
          <div className="space-y-4">
            <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button 
                  variant="default" 
                  fullWidth
                  onClick={() => navigate('/interactive-lessons')}
                  iconName="Play"
                  iconPosition="left"
                  iconSize={16}
                >
                  Start New Lesson
                </Button>
                <Button 
                  variant="outline" 
                  fullWidth
                  onClick={() => navigate('/quiz-center')}
                  iconName="Brain"
                  iconPosition="left"
                  iconSize={16}
                >
                  Take Quiz
                </Button>
                <Button 
                  variant="ghost" 
                  fullWidth
                  onClick={() => navigate('/student-profile')}
                  iconName="User"
                  iconPosition="left"
                  iconSize={16}
                >
                  View Profile
                </Button>
              </div>
            </div>

            {/* Achievement Showcase */}
            <div className="bg-gradient-to-br from-accent/10 to-success/10 rounded-lg p-4 border border-border">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Star" size={20} color="var(--color-accent)" />
                <h3 className="text-lg font-semibold text-foreground">Latest Achievement</h3>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-warning rounded-full flex items-center justify-center mx-auto mb-2">
                  <Icon name="TreePine" size={24} color="white" />
                </div>
                <h4 className="font-semibold text-foreground">Tree Planter</h4>
                <p className="text-sm text-muted-foreground">Planted 15+ trees</p>
                <div className="mt-2 flex items-center justify-center space-x-1">
                  <Icon name="Plus" size={12} color="var(--color-success)" />
                  <span className="text-sm font-medium text-success">100 eco-points</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;