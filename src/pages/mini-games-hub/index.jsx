import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import GameCard from './components/GameCard';
import CategoryFilter from './components/CategoryFilter';
import ProgressTracker from './components/ProgressTracker';
import DailyChallenges from './components/DailyChallenges';
import SocialLeaderboard from './components/SocialLeaderboard';

const MiniGamesHub = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  // Mock games data
  const games = [
    {
      id: 1,
      title: 'Recycling Sorter',
      description: 'Sort waste into correct bins and learn recycling principles',
      category: 'waste',
      difficulty: 'easy',
      thumbnail: '/api/placeholder/280/160',
      playTime: '5-8 min',
      ecoPoints: 50,
      rating: 4.8,
      completed: true,
      bestScore: 2450,
      learningObjectives: ['Waste classification', 'Recycling processes', 'Environmental impact'],
      requiredLevel: 1
    },
    {
      id: 2,
      title: 'Energy Conservation Puzzle',
      description: 'Solve puzzles to optimize home energy usage and reduce consumption',
      category: 'energy',
      difficulty: 'medium',
      thumbnail: '/api/placeholder/280/160',
      playTime: '10-15 min',
      ecoPoints: 75,
      rating: 4.6,
      completed: false,
      bestScore: 0,
      learningObjectives: ['Energy efficiency', 'Smart home systems', 'Carbon footprint'],
      requiredLevel: 3
    },
    {
      id: 3,
      title: 'Wildlife Protection Adventure',
      description: 'Navigate through ecosystems and protect endangered species',
      category: 'conservation',
      difficulty: 'hard',
      thumbnail: '/api/placeholder/280/160',
      playTime: '15-20 min',
      ecoPoints: 100,
      rating: 4.9,
      completed: false,
      bestScore: 0,
      learningObjectives: ['Biodiversity', 'Habitat conservation', 'Species protection'],
      requiredLevel: 5
    },
    {
      id: 4,
      title: 'Climate Action Challenge',
      description: 'Make decisions to combat climate change in various scenarios',
      category: 'climate',
      difficulty: 'medium',
      thumbnail: '/api/placeholder/280/160',
      playTime: '12-18 min',
      ecoPoints: 85,
      rating: 4.7,
      completed: true,
      bestScore: 3200,
      learningObjectives: ['Climate science', 'Mitigation strategies', 'Adaptation measures'],
      requiredLevel: 4
    },
    {
      id: 5,
      title: 'Water Conservation Quest',
      description: 'Manage water resources and learn conservation techniques',
      category: 'water',
      difficulty: 'easy',
      thumbnail: '/api/placeholder/280/160',
      playTime: '6-10 min',
      ecoPoints: 60,
      rating: 4.5,
      completed: true,
      bestScore: 1800,
      learningObjectives: ['Water cycle', 'Conservation methods', 'Water quality'],
      requiredLevel: 2
    },
    {
      id: 6,
      title: 'Sustainable Transport Race',
      description: 'Race using eco-friendly transportation methods',
      category: 'transport',
      difficulty: 'easy',
      thumbnail: '/api/placeholder/280/160',
      playTime: '7-12 min',
      ecoPoints: 65,
      rating: 4.4,
      completed: false,
      bestScore: 0,
      learningObjectives: ['Green transportation', 'Urban planning', 'Emission reduction'],
      requiredLevel: 2
    }
  ];

  const categories = [
    { id: 'all', name: 'All Games', icon: 'Grid3X3' },
    { id: 'waste', name: 'Waste Management', icon: 'Recycle' },
    { id: 'energy', name: 'Energy', icon: 'Zap' },
    { id: 'conservation', name: 'Conservation', icon: 'TreePine' },
    { id: 'climate', name: 'Climate', icon: 'CloudRain' },
    { id: 'water', name: 'Water', icon: 'Droplets' },
    { id: 'transport', name: 'Transport', icon: 'Car' }
  ];

  const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'easy', name: 'Easy' },
    { id: 'medium', name: 'Medium' },
    { id: 'hard', name: 'Hard' }
  ];

  // Filter games based on selected filters
  const filteredGames = games?.filter(game => {
    const matchesCategory = selectedCategory === 'all' || game?.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || game?.difficulty === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const completedGames = games?.filter(game => game?.completed)?.length;
  const totalEcoPoints = games?.filter(game => game?.completed)?.reduce((sum, game) => sum + game?.ecoPoints, 0);
  const averageScore = games?.filter(game => game?.bestScore > 0)?.reduce((sum, game) => sum + game?.bestScore, 0) / games?.filter(game => game?.bestScore > 0)?.length || 0;

  const handlePlayGame = (gameId) => {
    // Navigate to game player interface with game ID
    navigate('/game-player-interface', { state: { gameId } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-warning to-accent rounded-lg flex items-center justify-center">
                <Icon name="Gamepad2" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Mini Games Hub</h1>
                <p className="text-muted-foreground">Learn environmental concepts through fun 2D games</p>
              </div>
            </div>
          </div>
          <Button 
            onClick={() => navigate('/student-dashboard')}
            variant="outline"
            iconName="ArrowLeft"
            iconPosition="left"
            iconSize={16}
          >
            Back to Dashboard
          </Button>
        </div>

        {/* Progress Overview */}
        <ProgressTracker 
          completedGames={completedGames}
          totalGames={games?.length}
          totalEcoPoints={totalEcoPoints}
          averageScore={Math.round(averageScore)}
        />

        {/* Filters */}
        <CategoryFilter 
          categories={categories}
          difficulties={difficulties}
          selectedCategory={selectedCategory}
          selectedDifficulty={selectedDifficulty}
          onCategoryChange={setSelectedCategory}
          onDifficultyChange={setSelectedDifficulty}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Games Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">
                {selectedCategory === 'all' ? 'All Games' : categories?.find(c => c?.id === selectedCategory)?.name} 
                <span className="text-muted-foreground ml-2">({filteredGames?.length})</span>
              </h2>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Filter" size={16} />
                <span>{selectedDifficulty === 'all' ? 'All levels' : selectedDifficulty}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
              {filteredGames?.map((game) => (
                <GameCard
                  key={game?.id}
                  game={game}
                  onPlay={() => handlePlayGame(game?.id)}
                />
              ))}
            </div>

            {filteredGames?.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="GamepadIcon" size={24} color="var(--color-muted-foreground)" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No games found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your filters to see more games</p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedDifficulty('all');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <DailyChallenges />
            <SocialLeaderboard />
            
            {/* Quick Stats */}
            <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Your Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Trophy" size={16} color="var(--color-warning)" />
                    <span className="text-sm text-muted-foreground">High Score</span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{Math.round(averageScore)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Target" size={16} color="var(--color-success)" />
                    <span className="text-sm text-muted-foreground">Completion</span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {Math.round((completedGames / games?.length) * 100)}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={16} color="var(--color-accent)" />
                    <span className="text-sm text-muted-foreground">Eco Points</span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{totalEcoPoints}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MiniGamesHub;