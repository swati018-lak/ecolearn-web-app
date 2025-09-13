import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import QuizCard from './components/QuizCard';
import QuizInterface from './components/QuizInterface';
import QuizResults from './components/QuizResults';
import CategoryFilter from './components/CategoryFilter';
import QuizStats from './components/QuizStats';

const QuizCenter = () => {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState('center'); // 'center', 'quiz', 'results'
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Mock data
  const userStats = {
    completed: 24,
    totalPoints: 3850,
    averageScore: 87,
    streak: 5
  };

  const categories = [
    { name: 'All', count: 32 },
    { name: 'Climate Change', count: 8 },
    { name: 'Renewable Energy', count: 6 },
    { name: 'Water Conservation', count: 5 },
    { name: 'Waste Management', count: 4 },
    { name: 'Biodiversity', count: 3 },
    { name: 'Air Pollution', count: 3 },
    { name: 'Sustainable Living', count: 2 },
    { name: 'Forest Conservation', count: 1 }
  ];

  const quizzes = [
    {
      id: 1,
      title: 'Climate Change Fundamentals',
      topic: 'Climate Change',
      description: 'Test your understanding of climate change causes, effects, and solutions. Learn about greenhouse gases, global warming, and mitigation strategies.',
      difficulty: 'Easy',
      questionCount: 15,
      duration: 20,
      maxPoints: 150,
      attempts: 1247,
      bestScore: 92,
      bestPoints: 138,
      completed: true,
      isNew: false
    },
    {
      id: 2,
      title: 'Renewable Energy Technologies',
      topic: 'Renewable Energy',
      description: 'Explore solar, wind, hydro, and other renewable energy sources. Understand their benefits, challenges, and implementation strategies.',
      difficulty: 'Medium',
      questionCount: 20,
      duration: 25,
      maxPoints: 200,
      attempts: 892,
      bestScore: null,
      bestPoints: null,
      completed: false,
      isNew: true
    },
    {
      id: 3,
      title: 'Water Conservation Techniques',
      topic: 'Water Conservation',
      description: 'Learn about water scarcity, conservation methods, rainwater harvesting, and sustainable water management practices.',
      difficulty: 'Easy',
      questionCount: 12,
      duration: 15,
      maxPoints: 120,
      attempts: 1534,
      bestScore: 78,
      bestPoints: 94,
      completed: true,
      isNew: false
    },
    {
      id: 4,
      title: 'Advanced Waste Management',
      topic: 'Waste Management',
      description: 'Deep dive into waste segregation, recycling processes, composting, and circular economy principles for sustainable waste management.',
      difficulty: 'Hard',
      questionCount: 25,
      duration: 35,
      maxPoints: 250,
      attempts: 456,
      bestScore: null,
      bestPoints: null,
      completed: false,
      isNew: true
    },
    {
      id: 5,
      title: 'Biodiversity and Ecosystems',
      topic: 'Biodiversity',
      description: 'Understand ecosystem balance, species conservation, habitat protection, and the importance of biodiversity for environmental health.',
      difficulty: 'Medium',
      questionCount: 18,
      duration: 22,
      maxPoints: 180,
      attempts: 723,
      bestScore: 85,
      bestPoints: 153,
      completed: true,
      isNew: false
    },
    {
      id: 6,
      title: 'Air Quality and Pollution Control',
      topic: 'Air Pollution',
      description: 'Learn about air pollutants, their sources, health impacts, and effective strategies for improving air quality in urban areas.',
      difficulty: 'Medium',
      questionCount: 16,
      duration: 20,
      maxPoints: 160,
      attempts: 634,
      bestScore: null,
      bestPoints: null,
      completed: false,
      isNew: false
    }
  ];

  const filteredQuizzes = quizzes?.filter(quiz => {
    const matchesCategory = selectedCategory === 'All' || quiz?.topic === selectedCategory;
    const matchesSearch = quiz?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         quiz?.topic?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedQuizzes = [...filteredQuizzes]?.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b?.id - a?.id;
      case 'difficulty':
        const difficultyOrder = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
        return difficultyOrder?.[a?.difficulty] - difficultyOrder?.[b?.difficulty];
      case 'points':
        return b?.maxPoints - a?.maxPoints;
      case 'popular':
        return b?.attempts - a?.attempts;
      default:
        return 0;
    }
  });

  const handleStartQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentView('quiz');
  };

  const handleQuizComplete = (results) => {
    setQuizResults(results);
    setCurrentView('results');
  };

  const handleQuizExit = () => {
    setCurrentView('center');
    setSelectedQuiz(null);
  };

  const handleRetakeQuiz = () => {
    setCurrentView('quiz');
    setQuizResults(null);
  };

  const handleBackToCenter = () => {
    setCurrentView('center');
    setSelectedQuiz(null);
    setQuizResults(null);
  };

  const handleViewLeaderboard = () => {
    navigate('/leaderboards');
  };

  if (currentView === 'quiz' && selectedQuiz) {
    return (
      <QuizInterface
        quiz={selectedQuiz}
        onQuizComplete={handleQuizComplete}
        onQuizExit={handleQuizExit}
      />
    );
  }

  if (currentView === 'results' && selectedQuiz && quizResults) {
    return (
      <QuizResults
        quiz={selectedQuiz}
        results={quizResults}
        onRetakeQuiz={handleRetakeQuiz}
        onBackToCenter={handleBackToCenter}
        onViewLeaderboard={handleViewLeaderboard}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb className="mb-6" />
        
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-2">Quiz Center</h1>
            <p className="text-lg text-muted-foreground">
              Test your environmental knowledge and earn eco-points through interactive quizzes
            </p>
          </div>
          
          <div className="mt-4 lg:mt-0">
            <ProgressIndicator 
              points={1250} 
              level={5} 
              streak={3} 
              nextLevelPoints={1500}
              className="lg:w-80"
            />
          </div>
        </div>

        {/* Statistics */}
        <QuizStats stats={userStats} className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            {/* Quick Actions */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/leaderboards')}
                  iconName="Trophy"
                  iconPosition="left"
                  iconSize={16}
                  className="justify-start"
                >
                  View Leaderboards
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/student-profile')}
                  iconName="User"
                  iconPosition="left"
                  iconSize={16}
                  className="justify-start"
                >
                  View Profile
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => navigate('/interactive-lessons')}
                  iconName="BookOpen"
                  iconPosition="left"
                  iconSize={16}
                  className="justify-start"
                >
                  Study Lessons
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <div className="bg-card rounded-lg border border-border p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="search"
                    placeholder="Search quizzes by title or topic..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-full"
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="ArrowUpDown" size={16} color="var(--color-muted-foreground)" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e?.target?.value)}
                      className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="newest">Newest First</option>
                      <option value="difficulty">By Difficulty</option>
                      <option value="points">By Points</option>
                      <option value="popular">Most Popular</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Available Quizzes
                </h2>
                <span className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground">
                  {sortedQuizzes?.length} quizzes
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {/* Grid view */}}
                  iconName="Grid3X3"
                  iconSize={16}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {/* List view */}}
                  iconName="List"
                  iconSize={16}
                />
              </div>
            </div>

            {/* Quiz Grid */}
            {sortedQuizzes?.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {sortedQuizzes?.map((quiz) => (
                  <QuizCard
                    key={quiz?.id}
                    quiz={quiz}
                    onStartQuiz={handleStartQuiz}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">No quizzes found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or category filter
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  iconName="RotateCcw"
                  iconPosition="left"
                  iconSize={16}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <QuickActionButton />
    </div>
  );
};

export default QuizCenter;