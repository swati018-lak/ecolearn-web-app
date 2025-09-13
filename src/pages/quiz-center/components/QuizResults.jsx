import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizResults = ({ quiz, results, onRetakeQuiz, onBackToCenter, onViewLeaderboard }) => {
  const getPerformanceLevel = (score) => {
    if (score >= 90) return { level: 'Excellent', color: 'success', icon: 'Trophy' };
    if (score >= 80) return { level: 'Great', color: 'primary', icon: 'Star' };
    if (score >= 70) return { level: 'Good', color: 'accent', icon: 'ThumbsUp' };
    if (score >= 60) return { level: 'Fair', color: 'warning', icon: 'Meh' };
    return { level: 'Needs Improvement', color: 'error', icon: 'AlertCircle' };
  };

  const performance = getPerformanceLevel(results?.score);
  const accuracy = Math.round((Object.values(results?.answers)?.filter(a => a?.correct)?.length / Object.keys(results?.answers)?.length) * 100);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const achievements = [
    { condition: results?.score >= 100, title: 'Perfect Score!', icon: 'Crown', color: 'accent' },
    { condition: results?.hintsUsed === 0, title: 'No Hints Needed', icon: 'Brain', color: 'primary' },
    { condition: results?.timeSpent < 300, title: 'Speed Demon', icon: 'Zap', color: 'warning' },
    { condition: accuracy === 100, title: 'Flawless Victory', icon: 'Target', color: 'success' }
  ]?.filter(achievement => achievement?.condition);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 bg-${performance?.color}/10`}>
            <Icon name={performance?.icon} size={40} color={`var(--color-${performance?.color})`} />
          </div>
          <h1 className="font-heading font-bold text-3xl text-foreground mb-2">Quiz Complete!</h1>
          <p className="text-lg text-muted-foreground">{quiz?.title}</p>
        </div>

        {/* Main Results */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Score Card */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg border border-border p-8 text-center">
              <div className="mb-6">
                <div className="text-6xl font-bold text-primary mb-2">{results?.score}%</div>
                <div className={`text-xl font-semibold text-${performance?.color} mb-4`}>
                  {performance?.level}
                </div>
                <div className="flex items-center justify-center space-x-6 text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Icon name="Zap" size={20} color="var(--color-accent)" />
                    <span className="font-data font-bold text-accent">{results?.points}</span>
                    <span className="text-sm">points earned</span>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">{accuracy}%</div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">{formatTime(results?.timeSpent)}</div>
                  <div className="text-sm text-muted-foreground">Time Taken</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Correct Answers</span>
                  <span className="font-data font-medium text-success">
                    {Object.values(results?.answers)?.filter(a => a?.correct)?.length}/{Object.keys(results?.answers)?.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Hints Used</span>
                  <span className="font-data font-medium">{results?.hintsUsed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Average Time</span>
                  <span className="font-data font-medium">{formatTime(Math.round(results?.timeSpent / Object.keys(results?.answers)?.length))}</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            {achievements?.length > 0 && (
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-heading font-semibold text-lg mb-4">Achievements</h3>
                <div className="space-y-3">
                  {achievements?.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <Icon name={achievement?.icon} size={20} color={`var(--color-${achievement?.color})`} />
                      <span className="text-sm font-medium">{achievement?.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Results */}
        <div className="bg-card rounded-lg border border-border p-8 mb-8">
          <h2 className="font-heading font-semibold text-xl mb-6">Question Review</h2>
          <div className="space-y-4">
            {Object.entries(results?.answers)?.map(([questionId, answer], index) => (
              <div key={questionId} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  answer?.correct ? 'bg-success text-success-foreground' : 'bg-error text-error-foreground'
                }`}>
                  <Icon name={answer?.correct ? "Check" : "X"} size={16} />
                </div>
                <div className="flex-1">
                  <span className="font-medium">Question {index + 1}</span>
                  <span className={`ml-2 text-sm ${answer?.correct ? 'text-success' : 'text-error'}`}>
                    {answer?.correct ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {answer?.correct ? '+10 pts' : '0 pts'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Button
            variant="default"
            size="lg"
            onClick={onRetakeQuiz}
            iconName="RotateCcw"
            iconPosition="left"
            iconSize={20}
            className="w-full sm:w-auto"
          >
            Retake Quiz
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={onViewLeaderboard}
            iconName="Trophy"
            iconPosition="left"
            iconSize={20}
            className="w-full sm:w-auto"
          >
            View Leaderboard
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            onClick={onBackToCenter}
            iconName="ArrowLeft"
            iconPosition="left"
            iconSize={20}
            className="w-full sm:w-auto"
          >
            Back to Quiz Center
          </Button>
        </div>

        {/* Motivational Message */}
        <div className="text-center mt-8 p-6 bg-primary/5 rounded-lg border border-primary/20">
          <Icon name="Leaf" size={32} color="var(--color-primary)" className="mx-auto mb-3" />
          <p className="text-lg font-medium text-primary mb-2">
            Great job on completing this environmental quiz!
          </p>
          <p className="text-sm text-muted-foreground">
            Every question you answer correctly brings us one step closer to a more sustainable future. 
            Keep learning and making a difference! 🌱
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;