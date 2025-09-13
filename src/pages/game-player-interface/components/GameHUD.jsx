import React from 'react';
import Icon from '../../../components/AppIcon'; // Corrected path

const GameHUD = ({ score, ecoPoints, lives, level, objectives, gameType }) => {
  return (
    <>
      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        {/* Score and Points */}
        <div className="flex items-center space-x-6">
          <div className="bg-white/90 rounded-lg px-3 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={16} color="var(--color-warning)" />
              <span className="text-sm font-semibold text-gray-700">Score: {score?.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="bg-white/90 rounded-lg px-3 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Leaf" size={16} color="var(--color-success)" />
              <span className="text-sm font-semibold text-gray-700">Eco: {ecoPoints}</span>
            </div>
          </div>
        </div>

        {/* Lives and Level */}
        <div className="flex items-center space-x-6">
          <div className="bg-white/90 rounded-lg px-3 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Heart" size={16} color="var(--color-destructive)" />
              <div className="flex space-x-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                      i < lives ? 'bg-red-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-white/90 rounded-lg px-3 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Trophy" size={16} color="var(--color-accent)" />
              <span className="text-sm font-semibold text-gray-700">Level {level}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Objectives Progress */}
      <div className="absolute top-20 right-4 w-80">
        <div className="bg-white/95 rounded-lg p-4 shadow-lg border border-gray-200">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Target" size={16} color="var(--color-primary)" />
            <h3 className="text-sm font-semibold text-gray-700">Objectives</h3>
          </div>
          
          <div className="space-y-2">
            {objectives?.map((objective, index) => (
              <div key={objective?.id} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  objective?.completed 
                    ? 'bg-green-500' 
                    : objective?.progress > 0 
                      ? 'bg-blue-500' :'bg-gray-300'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className={`text-xs ${
                    objective?.completed ? 'text-green-600 line-through' : 'text-gray-700'
                  }`}>
                    {objective?.text}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                    <div
                      className={`h-1 rounded-full transition-all duration-300 ${
                        objective?.completed ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{
                        width: `${Math.min((objective?.progress / objective?.target) * 100, 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Game Type Specific HUD Elements */}
      {gameType === 'sorting' && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white/90 rounded-lg px-4 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Recycle" size={16} color="var(--color-success)" />
              <span className="text-sm font-medium text-gray-700">Drag items to correct bins</span>
            </div>
          </div>
        </div>
      )}

      {gameType === 'adventure' && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white/90 rounded-lg px-4 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} color="var(--color-primary)" />
              <span className="text-sm font-medium text-gray-700">Protect wildlife and habitats</span>
            </div>
          </div>
        </div>
      )}

      {gameType === 'puzzle' && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-white/90 rounded-lg px-4 py-2 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={16} color="var(--color-warning)" />
              <span className="text-sm font-medium text-gray-700">Optimize energy consumption</span>
            </div>
          </div>
        </div>
      )}

      {/* Mini Map or Progress Indicator */}
      <div className="absolute bottom-4 left-4">
        <div className="bg-white/90 rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="text-xs text-gray-600 mb-2">Progress</div>
          <div className="w-24 bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((score / 1000) * 100, 100)}%` }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {Math.min(Math.floor((score / 1000) * 100), 100)}% Complete
          </div>
        </div>
      </div>
    </>
  );
};

export default GameHUD;