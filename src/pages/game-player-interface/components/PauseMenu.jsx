import React from 'react';
import Button from '../../../components/ui/Button'; // Corrected path
import Icon from '../../../components/AppIcon'; // Corrected path

const PauseMenu = ({ onResume, onRestart, onQuit }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg p-6 shadow-xl border border-border max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Pause" size={32} color="var(--color-primary)" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Game Paused</h2>
          <p className="text-muted-foreground">Take a break or continue your environmental adventure</p>
        </div>

        <div className="space-y-3">
          <Button
            variant="default"
            fullWidth
            onClick={onResume}
            iconName="Play"
            iconPosition="left"
            iconSize={16}
          >
            Resume Game
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            onClick={onRestart}
            iconName="RotateCcw"
            iconPosition="left"
            iconSize={16}
          >
            Restart Level
          </Button>
          
          <Button
            variant="ghost"
            fullWidth
            onClick={onQuit}
            iconName="Home"
            iconPosition="left"
            iconSize={16}
          >
            Return to Games Hub
          </Button>
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Keyboard" size={14} />
              <span>ESC to pause</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Mouse" size={14} />
              <span>Click to interact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PauseMenu;