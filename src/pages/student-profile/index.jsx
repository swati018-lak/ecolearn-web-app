import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';

import ProfileHeader from './components/ProfileHeader';
import AchievementGrid from './components/AchievementGrid';
import ChallengeHistory from './components/ChallengeHistory';
import LearningProgress from './components/LearningProgress';
import AccountSettings from './components/AccountSettings';
import ShareableCard from './components/ShareableCard';

const StudentProfile = () => {
  const [activeTab, setActiveTab] = useState('achievements');

  // Mock student data
  const studentData = {
    id: "STU001",
    name: "Arjun Sharma",
    email: "arjun.sharma@email.com",
    phone: "+91 98765 43210",
    school: "Green Valley International School",
    class: "10th Grade",
    level: 8,
    ecoPoints: 2450,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    bio: `Passionate about environmental conservation and sustainable living. I love participating in tree plantation drives and spreading awareness about climate change among my peers.`,
    impact: {
      treesPlanted: 25,
      wasteReduced: 45,
      energySaved: 120
    },
    joinedAt: "2024-01-15",
    lastActive: "2025-09-10"
  };

  // Mock achievements data
  const achievementsData = [
    {
      id: 1,
      title: "Tree Planting Champion",
      description: "Planted 25+ trees in community drives",
      category: "Tree Planter",
      points: 500,
      unlockedAt: "2025-08-15T10:30:00Z"
    },
    {
      id: 2,
      title: "Waste Reduction Hero",
      description: "Reduced 50kg+ waste through recycling",
      category: "Waste Warrior",
      points: 300,
      unlockedAt: "2025-07-22T14:20:00Z"
    },
    {
      id: 3,
      title: "Energy Conservation Expert",
      description: "Saved 100+ kWh through smart practices",
      category: "Energy Saver",
      points: 400,
      unlockedAt: "2025-06-10T09:15:00Z"
    },
    {
      id: 4,
      title: "Quiz Master",
      description: "Scored 90%+ in 10 environmental quizzes",
      category: "Quiz Master",
      points: 250,
      unlockedAt: "2025-05-28T16:45:00Z"
    },
    {
      id: 5,
      title: "30-Day Learning Streak",
      description: "Completed lessons for 30 consecutive days",
      category: "Learning Streak",
      points: 600,
      unlockedAt: "2025-04-18T11:30:00Z"
    },
    {
      id: 6,
      title: "Community Helper",
      description: "Helped 5+ classmates with eco-challenges",
      category: "Community Helper",
      points: 200,
      unlockedAt: "2025-03-25T13:20:00Z"
    }
  ];

  // Mock challenge history data
  const challengeHistoryData = [
    {
      id: 1,
      title: "School Garden Tree Plantation",
      description: "Plant 5 saplings in the school garden and document their growth",
      status: "verified",
      category: "Tree Planting",
      points: 150,
      startedAt: "2025-08-01T09:00:00Z",
      completedAt: "2025-08-15T17:30:00Z",
      evidencePhoto: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?w=200&h=200&fit=crop",
      verificationNote: "Excellent work! All 5 saplings are healthy and properly planted.",
      verifiedBy: "Ms. Priya Patel (Environmental Science Teacher)"
    },
    {
      id: 2,
      title: "Plastic-Free Week Challenge",
      description: "Avoid single-use plastics for one week and document alternatives used",
      status: "completed",
      category: "Waste Reduction",
      points: 100,
      startedAt: "2025-07-15T00:00:00Z",
      completedAt: "2025-07-22T23:59:00Z",
      evidencePhoto: "https://images.pixabay.com/photo/2018/05/11/08/11/plastic-bottles-3389729_1280.jpg?w=200&h=200&fit=crop",
      verificationNote: "Great initiative! Your documentation shows creative plastic alternatives.",
      verifiedBy: "Mr. Rajesh Kumar (Eco-Club Coordinator)"
    },
    {
      id: 3,
      title: "Energy Audit at Home",
      description: "Conduct a home energy audit and implement 3 energy-saving measures",
      status: "ongoing",
      category: "Energy Conservation",
      points: 120,
      startedAt: "2025-09-01T10:00:00Z",
      evidencePhoto: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop"
    },
    {
      id: 4,
      title: "Rainwater Harvesting Setup",
      description: "Set up a simple rainwater harvesting system at home",
      status: "pending",
      category: "Water Conservation",
      points: 200,
      startedAt: "2025-08-28T08:00:00Z",
      evidencePhoto: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?w=200&h=200&fit=crop"
    }
  ];

  // Mock learning progress data
  const learningProgressData = {
    lessonsCompleted: 45,
    quizzesCompleted: 28,
    averageScore: 87,
    currentStreak: 12,
    subjectPerformance: [
      { subject: "Climate Change", score: 92 },
      { subject: "Biodiversity", score: 85 },
      { subject: "Renewable Energy", score: 88 },
      { subject: "Waste Management", score: 90 },
      { subject: "Water Conservation", score: 82 }
    ],
    knowledgeAreas: [
      { name: "Environmental Science", value: 35 },
      { name: "Sustainability", value: 25 },
      { name: "Conservation", value: 20 },
      { name: "Green Technology", value: 15 },
      { name: "Policy & Awareness", value: 5 }
    ],
    recentActivities: [
      {
        id: 1,
        type: "lesson",
        title: "Solar Energy Fundamentals",
        subject: "Renewable Energy",
        score: 94,
        completedAt: "2025-09-09T14:30:00Z"
      },
      {
        id: 2,
        type: "quiz",
        title: "Biodiversity Conservation Quiz",
        subject: "Biodiversity",
        score: 88,
        completedAt: "2025-09-08T16:45:00Z"
      },
      {
        id: 3,
        type: "lesson",
        title: "Plastic Pollution Impact",
        subject: "Waste Management",
        score: 91,
        completedAt: "2025-09-07T11:20:00Z"
      },
      {
        id: 4,
        type: "quiz",
        title: "Climate Change Effects",
        subject: "Climate Change",
        score: 96,
        completedAt: "2025-09-06T13:15:00Z"
      }
    ]
  };

  const tabs = [
    { id: 'achievements', label: 'Achievements', icon: 'Award', count: achievementsData?.length },
    { id: 'challenges', label: 'Challenge History', icon: 'Target', count: challengeHistoryData?.length },
    { id: 'progress', label: 'Learning Progress', icon: 'TrendingUp', count: null },
    { id: 'settings', label: 'Account Settings', icon: 'Settings', count: null }
  ];

  const handleUpdateProfile = (updatedData) => {
    console.log('Profile updated:', updatedData);
    // In a real app, this would make an API call to update the profile
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'achievements':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Your Achievements</h2>
                <p className="text-muted-foreground">
                  You've earned {achievementsData?.length} badges and certificates
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Zap" size={16} color="var(--color-accent)" />
                <span className="font-data text-sm font-medium text-accent">
                  Total: {achievementsData?.reduce((sum, achievement) => sum + achievement?.points, 0)} points
                </span>
              </div>
            </div>
            <AchievementGrid achievements={achievementsData} />
            {/* Share Achievement Section */}
            <div className="mt-8">
              <ShareableCard 
                student={studentData} 
                achievement={achievementsData?.[0]} 
              />
            </div>
          </div>
        );
        
      case 'challenges':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Challenge History</h2>
              <p className="text-muted-foreground">
                Track your environmental challenges and real-world impact
              </p>
            </div>
            {/* Challenge Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
                <Icon name="CheckCircle" size={24} color="var(--color-success)" className="mx-auto mb-2" />
                <div className="font-data text-xl font-bold text-success">
                  {challengeHistoryData?.filter(c => c?.status === 'verified' || c?.status === 'completed')?.length}
                </div>
                <div className="font-caption text-xs text-muted-foreground">Completed</div>
              </div>
              
              <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
                <Icon name="Clock" size={24} color="var(--color-warning)" className="mx-auto mb-2" />
                <div className="font-data text-xl font-bold text-warning">
                  {challengeHistoryData?.filter(c => c?.status === 'ongoing')?.length}
                </div>
                <div className="font-caption text-xs text-muted-foreground">Ongoing</div>
              </div>
              
              <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
                <Icon name="AlertCircle" size={24} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
                <div className="font-data text-xl font-bold text-muted-foreground">
                  {challengeHistoryData?.filter(c => c?.status === 'pending')?.length}
                </div>
                <div className="font-caption text-xs text-muted-foreground">Pending</div>
              </div>
              
              <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border text-center">
                <Icon name="Zap" size={24} color="var(--color-accent)" className="mx-auto mb-2" />
                <div className="font-data text-xl font-bold text-accent">
                  {challengeHistoryData?.reduce((sum, challenge) => sum + (challenge?.points || 0), 0)}
                </div>
                <div className="font-caption text-xs text-muted-foreground">Points Earned</div>
              </div>
            </div>
            <ChallengeHistory challenges={challengeHistoryData} />
          </div>
        );
        
      case 'progress':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Learning Progress</h2>
              <p className="text-muted-foreground">
                Track your educational journey and knowledge growth
              </p>
            </div>
            
            <LearningProgress progressData={learningProgressData} />
          </div>
        );
        
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Account Settings</h2>
              <p className="text-muted-foreground">
                Manage your profile, preferences, and privacy settings
              </p>
            </div>
            
            <AccountSettings 
              student={studentData} 
              onUpdateProfile={handleUpdateProfile} 
            />
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Student Profile - EcoLearn</title>
        <meta name="description" content="View and manage your environmental learning profile, achievements, and progress on EcoLearn platform." />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Breadcrumb className="mb-6" />
        
        {/* Profile Header */}
        <ProfileHeader student={studentData} />
        
        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`
                    flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-smooth
                    ${activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                    }
                  `}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                  {tab?.count && (
                    <span className="ml-1 bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-xs font-medium">
                      {tab?.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Tab Content */}
        <div className="pb-8">
          {renderTabContent()}
        </div>
      </main>
      <QuickActionButton />
    </div>
  );
};

export default StudentProfile;