import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import GameCanvas from './components/GameCanvas';
import GameHUD from './components/GameHUD';
import PauseMenu from './components/PauseMenu';
import GameOverScreen from './components/GameOverScreen';
import EducationalTooltip from './components/EducationalTooltip';
import AchievementNotification from './components/AchievementNotification';

const GamePlayerInterface = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const gameId = location?.state?.gameId || 1;

  // Game States
  const [gameState, setGameState] = useState('playing');
  const [gameData, setGameData] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [currentTooltip, setCurrentTooltip] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [showAchievement, setShowAchievement] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);

  // Game Progress
  const [score, setScore] = useState(0);
  const [ecoPoints, setEcoPoints] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [objectives, setObjectives] = useState([]);

  // Load game data based on gameId
  useEffect(() => {
    const gamesData = {
      1: {
        id: 1,
        title: 'Recycling Sorter',
        type: 'sorting',
        description: 'Sort waste into correct bins and learn recycling principles',
        controls: {
          primary: 'drag-drop',
          secondary: 'click'
        },
        objectives: [
          { id: 1, text: 'Sort 20 items correctly', progress: 0, target: 20, completed: false },
          { id: 2, text: 'Achieve 80% accuracy', progress: 0, target: 80, completed: false },
          { id: 3, text: 'Learn 3 recycling facts', progress: 0, target: 3, completed: false }
        ],
        tooltips: [
          { id: 1, trigger: 'plastic', content: 'Plastic bottles go in the recycling bin. They can be turned into new products!' },
          { id: 2, trigger: 'organic', content: 'Food scraps belong in the compost bin where they break down naturally.' },
          { id: 3, trigger: 'paper', content: 'Paper can be recycled up to 7 times before the fibers become too short.' }
        ]
      },
      2: {
        id: 2,
        title: 'Energy Conservation Puzzle',
        type: 'puzzle',
        description: 'Solve puzzles to optimize home energy usage',
        controls: {
          primary: 'click',
          secondary: 'drag-drop'
        },
        objectives: [
          { id: 1, text: 'Complete 5 energy puzzles', progress: 0, target: 5, completed: false },
          { id: 2, text: 'Save 100 units of energy', progress: 0, target: 100, completed: false },
          { id: 3, text: 'No hints used', progress: 0, target: 1, completed: false }
        ]
      },
      3: {
        id: 3,
        title: 'Wildlife Protection Adventure',
        type: 'adventure',
        description: 'Navigate through ecosystems and protect endangered species',
        controls: {
          primary: 'arrow-keys',
          secondary: 'space'
        },
        objectives: [
          { id: 1, text: 'Rescue 2 endangered animals', progress: 0, target: 2, completed: false },
          { id: 2, text: 'Clean 1 pollution site', progress: 0, target: 1, completed: false },
          { id: 3, text: 'Complete without losing lives', progress: 0, target: 1, completed: false }
        ]
      }
    };

    const game = gamesData?.[gameId];
    if (game) {
      setGameData(game);
      setObjectives(game?.objectives?.map(obj => ({ ...obj })));
    }
  }, [gameId]);

  // Game Timer
  useEffect(() => {
    let interval;
    if (gameState === 'playing' && !isPaused) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState, isPaused]);

  // Game Controls
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.key === 'Escape' || e?.key === 'p' || e?.key === 'P') {
        togglePause();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const togglePause = () => {
    if (gameState === 'playing') {
      setIsPaused(!isPaused);
      setGameState(isPaused ? 'playing' : 'paused');
    }
  };

  const handleGameAction = (action, data) => {
    switch (action) {
      case 'score':
        setScore(prev => prev + data);
        break;
      case 'ecoPoints':
        setEcoPoints(prev => prev + data);
        break;
      case 'loseLife':
        setLives(prev => {
          const newLives = Math.max(0, prev - 1);
          if (newLives === 0) {
            setGameState('gameOver');
          }
          return newLives;
        });
        break;
      case 'nextLevel':
        setLevel(prev => prev + 1);
        break;
      case 'showTooltip':
        setCurrentTooltip(data);
        setShowTooltip(true);
        setHintUsed(true);
        setTimeout(() => setShowTooltip(false), 5000);
        break;
      case 'achievement':
        setAchievements(prev => [...prev, data]);
        setShowAchievement(true);
        setTimeout(() => setShowAchievement(false), 3000);
        break;
      case 'adventure_action':
          setObjectives(prev => {
              const newObjectives = prev.map(obj => {
                  if (obj.id === 1 && data.type === 'animal_rescued') {
                      const newProgress = obj.progress + data.amount;
                      return { ...obj, progress: newProgress, completed: newProgress >= obj.target };
                  } else if (obj.id === 2 && data.type === 'pollution_cleaned') {
                      const newProgress = obj.progress + data.amount;
                      return { ...obj, progress: newProgress, completed: newProgress >= obj.target };
                  }
                  return obj;
              });

              if (lives === 3) {
                  const noLossObjective = newObjectives.find(obj => obj.id === 3);
                  if(noLossObjective) {
                    noLossObjective.progress = 1;
                    noLossObjective.completed = true;
                  }
              }

              const allObjectivesCompleted = newObjectives.every(obj => obj.completed);
              if (allObjectivesCompleted) {
                  setGameState('completed');
                  handleGameAction('achievement', { title: 'Mission Complete!', description: 'You finished all objectives!', points: 500, ecoPoints: 100 });
              }

              return newObjectives;
          });
          break;
      case 'puzzle_action':
          setObjectives(prev => {
              const newObjectives = prev.map(obj => {
                  if (obj.id === 1) {
                      const newProgress = obj.progress + 1;
                      return { ...obj, progress: newProgress, completed: newProgress >= obj.target };
                  } else if (obj.id === 2) {
                      let energySaved = 0;
                      if (data.type === 'appliance') {
                          energySaved = 25;
                      } else if (data.type === 'solar') {
                          energySaved = 25;
                      }
                      const newProgress = obj.progress + energySaved;
                      return { ...obj, progress: newProgress, completed: newProgress >= obj.target };
                  }
                  return obj;
              });
              
              if (!hintUsed) {
                  const noHintObjective = newObjectives.find(obj => obj.id === 3);
                  if(noHintObjective) {
                    noHintObjective.completed = true;
                  }
              }

              const allObjectivesCompleted = newObjectives.every(obj => obj.completed);
              if (allObjectivesCompleted) {
                  setGameState('completed');
                  handleGameAction('achievement', { title: 'Mission Complete!', description: 'You finished all objectives!', points: 500, ecoPoints: 100 });
              }

              return newObjectives;
          });
          break;
      case 'gameComplete':
          setGameState('completed');
          break;
      default:
        break;
    }
  };

  const handleRestart = () => {
    setScore(0);
    setEcoPoints(0);
    setLives(3);
    setLevel(1);
    setTimeElapsed(0);
    setGameState('playing');
    setIsPaused(false);
    setHintUsed(false);
    if (gameData) {
      setObjectives(gameData?.objectives?.map(obj => ({...obj})) || []);
    }
  };

  const handleQuit = () => {
    navigate('/mini-games-hub');
  };

  if (!gameData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Gamepad2" size={24} color="var(--color-primary)" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Loading Game...</h2>
          <Button variant="outline" onClick={() => navigate('/mini-games-hub')}>
            Back to Games
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Game Header */}
      <div className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={togglePause}
            iconName={isPaused ? "Play" : "Pause"}
            iconPosition="left"
            iconSize={14}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
          <div className="text-sm text-muted-foreground">
            {gameData?.title} - Level {level}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-muted-foreground">
            {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60)?.toString()?.padStart(2, '0')}
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleQuit}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            Quit
          </Button>
        </div>
      </div>
      {/* Game Content */}
      <div className="flex-1 flex">
        {/* Game Area */}
        <div className="flex-1 relative">
          <GameCanvas 
            gameData={gameData}
            gameState={gameState}
            onGameAction={handleGameAction}
            score={score}
            level={level}
          />
          
          {/* HUD Overlay */}
          <GameHUD 
            score={score}
            ecoPoints={ecoPoints}
            lives={lives}
            level={level}
            objectives={objectives}
            gameType={gameData?.type}
          />

          {/* Educational Tooltip */}
          {showTooltip && currentTooltip && (
            <EducationalTooltip 
              content={currentTooltip}
              onClose={() => setShowTooltip(false)}
            />
          )}

          {/* Achievement Notification */}
          {showAchievement && achievements?.length > 0 && (
            <AchievementNotification 
              achievement={achievements?.[achievements?.length - 1]}
              onClose={() => setShowAchievement(false)}
            />
          )}
        </div>

        {/* Controls Panel */}
        <div className="w-80 bg-card border-l border-border p-4 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Controls</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              {gameData?.type === 'sorting' && (
                <>
                  <div className="flex items-center space-x-2">
                    <Icon name="Move" size={14} />
                    <span>Drag items to sort them</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MousePointer" size={14} />
                    <span>Click for item details</span>
                  </div>
                </>
              )}
              {gameData?.type === 'adventure' && (
                <>
                  <div className="flex items-center space-x-2">
                    <Icon name="ArrowUp" size={14} />
                    <span>Arrow keys to move</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Space" size={14} />
                    <span>Space to interact</span>
                  </div>
                </>
              )}
              <div className="flex items-center space-x-2">
                <Icon name="Pause" size={14} />
                <span>ESC or P to pause</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Objectives</h3>
            <div className="space-y-2">
              {objectives?.map((objective) => (
                <div key={objective?.id} className="flex items-start space-x-2">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center mt-0.5 ${
                    objective?.completed 
                      ? 'bg-success border-success' :'border-muted-foreground'
                  }`}>
                    {objective?.completed && (
                      <Icon name="Check" size={10} color="white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm ${objective?.completed ? 'text-success line-through' : 'text-foreground'}`}>
                      {objective?.text}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {objective?.progress}/{objective?.target}
                    </div>
                    <div className="w-full bg-muted rounded-full h-1 mt-1">
                      <div 
                        className={`h-1 rounded-full transition-all duration-300 ${
                          objective?.completed ? 'bg-success' : 'bg-primary'
                        }`}
                        style={{ width: `${Math.min((objective?.progress / objective?.target) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Tips</h3>
            <div className="text-sm text-muted-foreground space-y-2">
              {gameData?.type === 'sorting' && (
                <>
                  <div>• Pay attention to material types</div>
                  <div>• Check recycling symbols</div>
                  <div>• Organic waste goes to compost</div>
                </>
              )}
              {gameData?.type === 'adventure' && (
                <>
                  <div>• Explore all areas carefully</div>
                  <div>• Interact with environmental clues</div>
                  <div>• Protect habitats from threats</div>
                </>
              )}
              {gameData?.type === 'puzzle' && (
                <>
                  <div>• Consider energy efficiency</div>
                  <div>• Look for renewable options</div>
                  <div>• Minimize waste and consumption</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Pause Menu */}
      {gameState === 'paused' && (
        <PauseMenu 
          onResume={() => {
            setIsPaused(false);
            setGameState('playing');
          }}
          onRestart={handleRestart}
          onQuit={handleQuit}
        />
      )}
      {/* Game Over Screen */}
      {(gameState === 'gameOver' || gameState === 'completed') && (
        <GameOverScreen 
          gameState={gameState}
          score={score}
          ecoPoints={ecoPoints}
          timeElapsed={timeElapsed}
          objectives={objectives}
          onRestart={handleRestart}
          onQuit={handleQuit}
          gameTitle={gameData?.title}
        />
      )}
    </div>
  );
};

export default GamePlayerInterface;