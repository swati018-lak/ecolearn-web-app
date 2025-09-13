import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import QuickActionButton from '../../components/ui/QuickActionButton';
import LeaderboardTabs from './components/LeaderboardTabs';
import FilterControls from './components/FilterControls';
import RankingTable from './components/RankingTable';
import AchievementShowcase from './components/AchievementShowcase';
import CompetitionCard from './components/CompetitionCard';
import UserPositionCard from './components/UserPositionCard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Leaderboards = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('individual');
  const [timePeriod, setTimePeriod] = useState('monthly');
  const [challengeFilter, setChallengeFilter] = useState('all');
  const [achievementFilter, setAchievementFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  // Mock current user data
  const currentUser = {
    id: 'user-123',
    name: 'Aarav Sharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    school: 'Green Valley International',
    class: '10-A',
    ecoPoints: 1250,
    level: 5,
    streak: 15,
    challengesCompleted: 28,
    badges: 12,
    rankChange: 3
  };

  // Mock students data
  const mockStudents = [
    {
      id: 'student-1',
      name: 'Priya Patel',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      school: 'Eco International School',
      class: '10-B',
      ecoPoints: 2150,
      level: 8,
      isOnline: true,
      recentAchievement: 'Tree Planting Master',
      weeklyProgress: 320
    },
    {
      id: 'student-2',
      name: 'Arjun Kumar',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      school: 'Nature Academy',
      class: '9-A',
      ecoPoints: 1890,
      level: 7,
      isOnline: false,
      recentAchievement: 'Waste Warrior',
      weeklyProgress: 280
    },
    {
      id: 'student-3',
      name: 'Sneha Reddy',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      school: 'Sustainable Future School',
      class: '10-C',
      ecoPoints: 1675,
      level: 6,
      isOnline: true,
      recentAchievement: 'Energy Saver',
      weeklyProgress: 245
    },
    {
      id: 'user-123',
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      school: 'Green Valley International',
      class: '10-A',
      ecoPoints: 1250,
      level: 5,
      isOnline: true,
      recentAchievement: 'Eco Champion',
      weeklyProgress: 180
    },
    {
      id: 'student-5',
      name: 'Kavya Singh',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      school: 'Green Earth Academy',
      class: '9-B',
      ecoPoints: 1120,
      level: 4,
      isOnline: false,
      recentAchievement: 'Water Guardian',
      weeklyProgress: 165
    },
    {
      id: 'student-6',
      name: 'Rohan Gupta',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      school: 'Eco International School',
      class: '10-A',
      ecoPoints: 980,
      level: 4,
      isOnline: true,
      recentAchievement: 'Plastic Fighter',
      weeklyProgress: 140
    }
  ];

  // Mock competitions data
  const mockCompetitions = [
    {
      id: 'comp-1',
      title: 'Green School Challenge 2024',
      description: 'Inter-school environmental competition focusing on waste reduction and tree planting initiatives.',
      icon: 'TreePine',
      status: 'active',
      participants: 1250,
      duration: '30 days',
      progress: 65,
      endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      rewards: ['₹10,000 Prize', 'Eco Trophy', 'Certificates'],
      isJoined: true
    },
    {
      id: 'comp-2',
      title: 'Water Conservation Drive',
      description: 'City-wide water saving competition with practical implementation tracking.',
      icon: 'Droplets',
      status: 'upcoming',
      participants: 850,
      duration: '21 days',
      endDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      rewards: ['Smart Water Bottles', 'Eco Badges', 'Recognition'],
      isJoined: false
    },
    {
      id: 'comp-3',
      title: 'Plastic-Free Campus',
      description: 'Challenge to eliminate single-use plastics from school premises.',
      icon: 'Recycle',
      status: 'active',
      participants: 650,
      duration: '45 days',
      progress: 40,
      endDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000),
      rewards: ['Eco Kits', 'Green Certificates', 'Media Coverage'],
      isJoined: false
    }
  ];

  // Mock nearby users for current user position
  const nearbyUsers = [
    {
      id: 'student-3',
      name: 'Sneha Reddy',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      school: 'Sustainable Future School',
      rank: 3,
      ecoPoints: 1675
    },
    {
      id: 'student-5',
      name: 'Kavya Singh',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      school: 'Green Earth Academy',
      rank: 5,
      ecoPoints: 1120
    }
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }, 1000);
  };

  const handleViewProfile = (studentId) => {
    navigate('/student-profile', { state: { studentId } });
  };

  const handleSendCongrats = (studentId) => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleJoinCompetition = (competitionId) => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleViewCompetitionDetails = (competitionId) => {
    console.log('View competition details:', competitionId);
  };

  const handleViewAllAchievements = () => {
    console.log('View all achievements');
  };

  const getCurrentUserRank = () => {
    const userIndex = mockStudents?.findIndex(student => student?.id === currentUser?.id);
    return userIndex !== -1 ? userIndex + 1 : null;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'individual':
        return (
          <div className="space-y-6">
            <UserPositionCard
              currentUser={currentUser}
              currentRank={getCurrentUserRank()}
              nearbyUsers={nearbyUsers}
              onViewProfile={handleViewProfile}
            />
            <RankingTable
              students={mockStudents}
              currentUserId={currentUser?.id}
              onViewProfile={handleViewProfile}
              onSendCongrats={handleSendCongrats}
              loading={loading}
            />
          </div>
        );
      
      case 'class':
        return (
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-elevation-1 text-center">
              <Icon name="Users" size={48} color="var(--color-primary)" className="mx-auto mb-4" />
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Class 10-A Rankings
              </h3>
              <p className="text-muted-foreground mb-4">
                Your class is currently ranked #3 in the school with 8,450 eco-points
              </p>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center">
                  <div className="font-data text-xl font-bold text-foreground">28</div>
                  <div className="font-caption text-xs text-muted-foreground">Students</div>
                </div>
                <div className="text-center">
                  <div className="font-data text-xl font-bold text-foreground">156</div>
                  <div className="font-caption text-xs text-muted-foreground">Challenges</div>
                </div>
                <div className="text-center">
                  <div className="font-data text-xl font-bold text-foreground">89</div>
                  <div className="font-caption text-xs text-muted-foreground">Badges</div>
                </div>
              </div>
            </div>
            <RankingTable
              students={mockStudents?.filter(student => student?.class === '10-A')}
              currentUserId={currentUser?.id}
              onViewProfile={handleViewProfile}
              onSendCongrats={handleSendCongrats}
              loading={loading}
            />
          </div>
        );
      
      case 'school':
        return (
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-elevation-1 text-center">
              <Icon name="School" size={48} color="var(--color-secondary)" className="mx-auto mb-4" />
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Green Valley International
              </h3>
              <p className="text-muted-foreground mb-4">
                School Rank: #7 in District | 45,230 total eco-points
              </p>
              <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto">
                <div className="text-center">
                  <div className="font-data text-lg font-bold text-foreground">450</div>
                  <div className="font-caption text-xs text-muted-foreground">Students</div>
                </div>
                <div className="text-center">
                  <div className="font-data text-lg font-bold text-foreground">1.2k</div>
                  <div className="font-caption text-xs text-muted-foreground">Challenges</div>
                </div>
                <div className="text-center">
                  <div className="font-data text-lg font-bold text-foreground">680</div>
                  <div className="font-caption text-xs text-muted-foreground">Badges</div>
                </div>
                <div className="text-center">
                  <div className="font-data text-lg font-bold text-foreground">25</div>
                  <div className="font-caption text-xs text-muted-foreground">Classes</div>
                </div>
              </div>
            </div>
            <RankingTable
              students={mockStudents}
              currentUserId={currentUser?.id}
              onViewProfile={handleViewProfile}
              onSendCongrats={handleSendCongrats}
              loading={loading}
            />
          </div>
        );
      
      case 'inter-school':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {mockCompetitions?.map((competition) => (
                <CompetitionCard
                  key={competition?.id}
                  competition={competition}
                  onJoin={handleJoinCompetition}
                  onViewDetails={handleViewCompetitionDetails}
                />
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <Breadcrumb />
            <div className="flex items-center space-x-3 mt-2">
              <Icon name="Trophy" size={28} color="var(--color-accent)" />
              <h1 className="font-heading text-3xl font-bold text-foreground">
                Leaderboards
              </h1>
            </div>
            <p className="text-muted-foreground mt-2">
              Track your environmental impact and compete with peers across different levels
            </p>
          </div>
          
          <ProgressIndicator
            points={currentUser?.ecoPoints}
            level={currentUser?.level}
            streak={currentUser?.streak}
            nextLevelPoints={1500}
            className="lg:w-80"
          />
        </div>

        {/* Notification */}
        {showNotification && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center space-x-3">
            <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            <span className="text-success font-medium">Action completed successfully!</span>
          </div>
        )}

        {/* Tabs */}
        <LeaderboardTabs activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Filters */}
        <FilterControls
          timePeriod={timePeriod}
          onTimePeriodChange={setTimePeriod}
          challengeFilter={challengeFilter}
          onChallengeFilterChange={setChallengeFilter}
          achievementFilter={achievementFilter}
          onAchievementFilterChange={setAchievementFilter}
          onRefresh={handleRefresh}
        />

        {/* Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            {renderTabContent()}
          </div>
          
          <div className="space-y-6">
            <AchievementShowcase
              achievements={[]}
              onViewAll={handleViewAllAchievements}
            />
            
            {/* Quick Actions */}
            <div className="bg-card rounded-lg p-6 shadow-elevation-1">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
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
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/interactive-lessons')}
                  iconName="BookOpen"
                  iconPosition="left"
                  iconSize={16}
                >
                  Start Learning
                </Button>
                <Button
                  variant="outline"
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
          </div>
        </div>
      </main>
      <QuickActionButton />
    </div>
  );
};

export default Leaderboards;