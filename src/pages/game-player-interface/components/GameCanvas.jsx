import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const GameCanvas = ({ gameData, gameState, onGameAction, score, level }) => {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const [gameItems, setGameItems] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [bins, setBins] = useState([]);

  useEffect(() => {
    if (gameData && canvasRef?.current) {
      initializeGame();
    }
  }, [gameData]);

  useEffect(() => {
    if (gameState === 'playing') {
      const animate = () => {
        updateGame();
        drawCanvas();
        animationFrameRef.current = requestAnimationFrame(animate);
      };
      animationFrameRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationFrameRef?.current) {
        cancelAnimationFrame(animationFrameRef?.current);
      }
    };
  }, [gameState, gameItems, bins, draggedItem]);

  const initializeGame = () => {
    if (gameData?.type === 'sorting') {
      initializeSortingGame();
    } else if (gameData?.type === 'adventure') {
      initializeAdventureGame();
    } else if (gameData?.type === 'puzzle') {
      initializePuzzleGame();
    }
  };

  const initializeSortingGame = () => {
    const wasteItems = [
      { id: 1, type: 'plastic', name: 'Bottle', icon: 'Bottle', x: 100, y: 100, correct_bin: 'recycling' },
      { id: 2, type: 'organic', name: 'Core', icon: 'AppleCore', x: 200, y: 100, correct_bin: 'compost' },
      { id: 3, type: 'paper', name: 'Paper', icon: 'Newspaper', x: 300, y: 100, correct_bin: 'recycling' },
      { id: 4, type: 'general', name: 'Bag', icon: 'Trash', x: 400, y: 100, correct_bin: 'trash' },
      { id: 5, type: 'glass', name: 'Glass', icon: 'Bottle', x: 500, y: 100, correct_bin: 'recycling' }
    ];

    const wasteBins = [
      { id: 'recycling', name: 'Recycling', x: 100, y: 400, width: 120, height: 100, color: '#22c55e', icon: 'Recycle' },
      { id: 'compost', name: 'Compost', x: 250, y: 400, width: 120, height: 100, color: '#f59e0b', icon: 'Leaf' },
      { id: 'trash', name: 'Trash', x: 400, y: 400, width: 120, height: 100, color: '#6b7280', icon: 'Trash' }
    ];

    setGameItems(wasteItems);
    setBins(wasteBins);
  };

  const initializeAdventureGame = () => {
    const adventureItems = [
      { id: 1, type: 'animal', name: 'Lost Fox', x: 150, y: 200, rescued: false, icon: 'Fox' },
      { id: 2, type: 'tree', name: 'Sapling', x: 300, y: 250, planted: false, icon: 'TreePine' },
      { id: 3, type: 'pollution', name: 'Litter', x: 450, y: 180, cleaned: false, icon: 'Droplet' },
      { id: 4, type: 'animal', name: 'Injured Bird', x: 200, y: 350, rescued: false, icon: 'Bird' }
    ];

    setGameItems(adventureItems);
  };

  const initializePuzzleGame = () => {
    const puzzleItems = [
      { id: 1, type: 'appliance', name: 'Light', x: 150, y: 150, efficient: false, on: true, icon: 'Lightbulb' },
      { id: 2, type: 'appliance', name: 'AC', x: 300, y: 200, efficient: false, on: true, icon: 'Thermometer' },
      { id: 3, type: 'solar', name: 'Solar', x: 450, y: 100, active: false, icon: 'Sun' },
      { id: 4, type: 'appliance', name: 'Fridge', x: 200, y: 300, efficient: false, on: true, icon: 'Fridge' }
    ];

    setGameItems(puzzleItems);
  };

  const updateGame = () => {
    // Game logic updates would go here
  };
  
  const drawCanvas = () => {
    const canvas = canvasRef?.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (gameData?.type === 'sorting') {
      bins?.forEach(bin => {
        drawBin(ctx, bin);
      });
    }

    gameItems?.forEach(item => {
      drawGameItem(ctx, item);
    });
  };

  const handleMouseDown = (e) => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef?.current;
    const rect = canvas?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const y = e?.clientY - rect?.top;

    const clickedItem = gameItems?.find(item => 
      x >= item?.x && x <= item?.x + 60 && 
      y >= item?.y && y <= item?.y + 60
    );

    if (clickedItem) {
      if (gameData?.type === 'sorting') {
        setDraggedItem(clickedItem);
      } else if (gameData?.type === 'adventure') {
        handleAdventureClick(clickedItem);
      } else if (gameData?.type === 'puzzle') {
        handlePuzzleClick(clickedItem);
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!draggedItem || gameState !== 'playing') return;

    const canvas = canvasRef?.current;
    const rect = canvas?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const y = e?.clientY - rect?.top;

    setGameItems(prev => prev?.map(item => 
      item?.id === draggedItem?.id ? { ...item, x: x - 30, y: y - 30 } : item
    ));
  };

  const handleMouseUp = (e) => {
    if (!draggedItem || gameState !== 'playing') return;

    const canvas = canvasRef?.current;
    const rect = canvas?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const y = e?.clientY - rect?.top;

    const targetBin = bins?.find(bin => 
      x >= bin?.x && x <= bin?.x + bin?.width && 
      y >= bin?.y && y <= bin?.y + bin?.height
    );

    if (targetBin) {
      handleItemSort(draggedItem, targetBin);
    }

    setDraggedItem(null);
  };

  const handleItemSort = (item, bin) => {
    if (item?.correct_bin === bin?.id) {
      onGameAction('score', 100);
      onGameAction('ecoPoints', 10);
      onGameAction('updateObjective', { id: 1, type: 'item_sorted', amount: 1 });
      
      const remainingItems = gameItems?.filter(i => i?.id !== item?.id);
      setGameItems(remainingItems);

      if (remainingItems.length === 0) {
        onGameAction('gameComplete');
      }
      
      const tooltip = gameData?.tooltips?.find(t => t?.trigger === item?.type);
      if (tooltip) {
        onGameAction('showTooltip', tooltip?.content);
      }
    } else {
      onGameAction('loseLife');
    }
  };

  const handleAdventureClick = (item) => {
    if (item?.type === 'animal' && !item?.rescued) {
      setGameItems(prev => prev.map(i => 
        i.id === item.id ? { ...i, rescued: true, icon: 'CheckCircle' } : i
      ));
      onGameAction('score', 150);
      onGameAction('ecoPoints', 25);
      onGameAction('adventure_action', { type: 'animal_rescued', amount: 1 });
    } else if (item?.type === 'pollution' && !item?.cleaned) {
        setGameItems(prev => prev.map(i =>
            i.id === item.id ? { ...i, cleaned: true, icon: 'CheckCircle' } : i
        ));
        onGameAction('score', 100);
        onGameAction('ecoPoints', 15);
        onGameAction('adventure_action', { type: 'pollution_cleaned', amount: 1 });
    }

    // Check for game completion
    const remainingItems = gameItems.filter(i => 
        (i.type === 'animal' && !i.rescued) || 
        (i.type === 'pollution' && !i.cleaned)
    );
    if (remainingItems.length === 0) {
        onGameAction('gameComplete');
    }
  };

  const handlePuzzleClick = (item) => {
    if (item?.type === 'appliance') {
      setGameItems(prev => prev.map(i => 
        i.id === item.id ? { ...i, on: !i.on } : i
      ));
      const points = item.on ? 50 : 25;
      onGameAction('score', points);
      onGameAction('ecoPoints', points === 50 ? 15 : 5);
      onGameAction('puzzle_action', { type: 'appliance' });
    } else if (item?.type === 'solar' && !item.active) {
        setGameItems(prev => prev.map(i => 
            i.id === item.id ? { ...i, active: true, icon: 'Zap' } : i
        ));
        onGameAction('score', 75);
        onGameAction('ecoPoints', 20);
        onGameAction('puzzle_action', { type: 'solar' });
    }
  };
  
  const drawGameItem = (ctx, item) => {
    const { x, y } = item;
    
    ctx.fillStyle = getItemColor(item);
    ctx.fillRect(x, y, 60, 60);
    
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 60, 60);
    
    ctx.fillStyle = '#fff';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(item?.name, x + 30, y + 35);
  };

  const drawBin = (ctx, bin) => {
    const { x, y, width, height, color, name } = bin;
    
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
    
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, width, height);
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(name, x + width / 2, y + height / 2);
  };

  const getItemColor = (item) => {
    switch (item?.type) {
      case 'plastic': return '#3b82f6';
      case 'organic': return '#22c55e';
      case 'paper': return '#f59e0b';
      case 'glass': return '#06b6d4';
      case 'general': return '#6b7280';
      case 'animal': return '#ec4899';
      case 'tree': return '#10b981';
      case 'pollution': return '#ef4444';
      case 'appliance': return '#8b5cf6';
      case 'solar': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-sky-50 to-green-50 relative overflow-hidden">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="absolute inset-0 cursor-pointer"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10">
          <Icon name="Sun" size={32} color="#f59e0b" />
        </div>
        <div className="absolute top-20 right-20">
          <Icon name="Cloud" size={28} color="#94a3b8" />
        </div>
        <div className="absolute bottom-10 left-1/4">
          <Icon name="TreePine" size={40} color="#22c55e" />
        </div>
        <div className="absolute bottom-10 right-1/4">
          <Icon name="Flower" size={24} color="#ec4899" />
        </div>
      </div>

      {gameItems?.length > 0 && gameData?.type === 'sorting' && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white/90 rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center space-x-2 text-sm text-gray-700">
            <Icon name="Move" size={16} />
            <span>Drag items to the correct bins to learn about recycling!</span>
          </div>
        </div>
      )}
      
      {gameData?.type === 'adventure' && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white/90 rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center space-x-2 text-sm text-gray-700">
            <Icon name="MousePointer" size={16} />
            <span>Click on animals and environmental elements to protect them!</span>
          </div>
        </div>
      )}

      {gameData?.type === 'puzzle' && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white/90 rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center space-x-2 text-sm text-gray-700">
            <Icon name="Zap" size={16} />
            <span>Click appliances to optimize energy usage and reduce consumption!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameCanvas;