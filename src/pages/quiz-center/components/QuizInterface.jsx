import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuizInterface = ({ quiz, onQuizComplete, onQuizExit }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(quiz?.duration * 60);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const questions = [
    {
      id: 1,
      type: 'multiple-choice',
      question: 'Which of the following is the most effective way to reduce carbon footprint?',
      options: [
        'Using public transportation',
        'Switching to renewable energy',
        'Reducing meat consumption',
        'All of the above'
      ],
      correctAnswer: 3,
      explanation: 'All these actions significantly contribute to reducing carbon footprint. A combination approach is most effective.',
      hint: 'Think about comprehensive lifestyle changes rather than single actions.',
      points: 10
    },
    {
      id: 2,
      type: 'true-false',
      question: 'Solar panels can generate electricity even on cloudy days.',
      correctAnswer: true,
      explanation: 'Solar panels can still generate electricity on cloudy days, though at reduced efficiency (10-25% of peak output).',
      hint: 'Consider how solar technology works with different light conditions.',
      points: 8
    },
    {
      id: 3,
      type: 'short-answer',
      question: 'Name three benefits of rainwater harvesting.',
      correctAnswer: ['reduces flooding', 'conserves water', 'recharges groundwater', 'reduces water bills', 'sustainable water source'],
      explanation: 'Rainwater harvesting helps reduce urban flooding, conserves precious water resources, and recharges groundwater levels.',
      hint: 'Think about both environmental and economic benefits.',
      points: 15
    }
  ];

  const currentQ = questions?.[currentQuestion];
  const progress = ((currentQuestion + 1) / questions?.length) * 100;

  useEffect(() => {
    if (timeRemaining > 0 && !showFeedback) {
      const timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0) {
      handleQuizComplete();
    }
  }, [timeRemaining, showFeedback]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showFeedback) return;
    setCurrentAnswer(answerIndex);
  };

  const handleTextAnswer = (value) => {
    setCurrentAnswer(value);
  };

  const submitAnswer = () => {
    const isCorrect = checkAnswer();
    setAnswers({ ...answers, [currentQ?.id]: { answer: currentAnswer, correct: isCorrect } });
    
    if (isCorrect) {
      setScore(score + currentQ?.points);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
    
    setShowFeedback(true);
  };

  const checkAnswer = () => {
    if (currentQ?.type === 'multiple-choice' || currentQ?.type === 'true-false') {
      return currentAnswer === currentQ?.correctAnswer;
    } else if (currentQ?.type === 'short-answer') {
      const userAnswer = currentAnswer?.toLowerCase()?.trim();
      return currentQ?.correctAnswer?.some(correct => 
        userAnswer?.includes(correct?.toLowerCase())
      );
    }
    return false;
  };

  const nextQuestion = () => {
    if (currentQuestion < questions?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentAnswer('');
      setShowFeedback(false);
      setShowHint(false);
    } else {
      handleQuizComplete();
    }
  };

  const handleQuizComplete = () => {
    const finalScore = Math.round((score / (questions?.length * 10)) * 100);
    onQuizComplete({
      score: finalScore,
      points: score,
      timeSpent: (quiz?.duration * 60) - timeRemaining,
      hintsUsed,
      answers
    });
  };

  const useHint = () => {
    setShowHint(true);
    setHintsUsed(hintsUsed + 1);
  };

  const renderQuestion = () => {
    switch (currentQ?.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {currentQ?.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showFeedback}
                className={`w-full p-4 text-left rounded-lg border transition-smooth ${
                  currentAnswer === index
                    ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 hover:bg-muted/50'
                } ${showFeedback && index === currentQ?.correctAnswer ? 'border-success bg-success/5' : ''}
                ${showFeedback && currentAnswer === index && index !== currentQ?.correctAnswer ? 'border-error bg-error/5' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    currentAnswer === index ? 'border-primary bg-primary' : 'border-muted-foreground'
                  }`}>
                    {currentAnswer === index && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>
        );

      case 'true-false':
        return (
          <div className="flex space-x-4">
            {[true, false]?.map((option) => (
              <button
                key={option?.toString()}
                onClick={() => handleAnswerSelect(option)}
                disabled={showFeedback}
                className={`flex-1 p-6 rounded-lg border transition-smooth ${
                  currentAnswer === option
                    ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 hover:bg-muted/50'
                } ${showFeedback && option === currentQ?.correctAnswer ? 'border-success bg-success/5' : ''}
                ${showFeedback && currentAnswer === option && option !== currentQ?.correctAnswer ? 'border-error bg-error/5' : ''}`}
              >
                <div className="text-center">
                  <Icon 
                    name={option ? "Check" : "X"} 
                    size={32} 
                    color={currentAnswer === option ? "var(--color-primary)" : "var(--color-muted-foreground)"} 
                    className="mx-auto mb-2"
                  />
                  <span className="font-semibold text-lg">{option ? "True" : "False"}</span>
                </div>
              </button>
            ))}
          </div>
        );

      case 'short-answer':
        return (
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Type your answer here..."
              value={currentAnswer}
              onChange={(e) => handleTextAnswer(e?.target?.value)}
              disabled={showFeedback}
              className="text-lg p-4"
            />
            <p className="text-sm text-muted-foreground">
              Provide a detailed answer. Multiple valid responses are accepted.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border shadow-elevation-1">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={onQuizExit}
                iconName="X"
                iconSize={20}
              />
              <div>
                <h1 className="font-heading font-bold text-xl text-foreground">{quiz?.title}</h1>
                <p className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions?.length}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1 bg-muted rounded-full">
                <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
                <span className="font-data text-sm font-medium">{formatTime(timeRemaining)}</span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-1 bg-accent/10 rounded-full">
                <Icon name="Zap" size={16} color="var(--color-accent)" />
                <span className="font-data text-sm font-medium text-accent">{score} pts</span>
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Question Area */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-lg border border-border p-8">
              <div className="mb-6">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  {currentQ?.question}
                </h2>
                
                {showHint && (
                  <div className="flex items-start space-x-3 p-4 bg-accent/5 border border-accent/20 rounded-lg mb-6">
                    <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
                    <div>
                      <p className="font-medium text-accent mb-1">Hint:</p>
                      <p className="text-sm text-muted-foreground">{currentQ?.hint}</p>
                    </div>
                  </div>
                )}
              </div>

              {renderQuestion()}

              {showFeedback && (
                <div className={`mt-6 p-4 rounded-lg border ${
                  answers?.[currentQ?.id]?.correct 
                    ? 'bg-success/5 border-success/20' :'bg-error/5 border-error/20'
                }`}>
                  <div className="flex items-start space-x-3">
                    <Icon 
                      name={answers?.[currentQ?.id]?.correct ? "CheckCircle" : "XCircle"} 
                      size={20} 
                      color={answers?.[currentQ?.id]?.correct ? "var(--color-success)" : "var(--color-error)"} 
                    />
                    <div>
                      <p className={`font-medium mb-2 ${
                        answers?.[currentQ?.id]?.correct ? 'text-success' : 'text-error'
                      }`}>
                        {answers?.[currentQ?.id]?.correct ? 'Correct!' : 'Incorrect'}
                      </p>
                      <p className="text-sm text-muted-foreground">{currentQ?.explanation}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-8">
                <div className="flex items-center space-x-2">
                  {!showHint && !showFeedback && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={useHint}
                      iconName="Lightbulb"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Use Hint
                    </Button>
                  )}
                  <span className="text-xs text-muted-foreground">
                    Worth {currentQ?.points} points
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  {!showFeedback ? (
                    <Button
                      variant="default"
                      onClick={submitAnswer}
                      disabled={currentAnswer === '' || currentAnswer === null}
                      iconName="Send"
                      iconPosition="right"
                      iconSize={16}
                    >
                      Submit Answer
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      onClick={nextQuestion}
                      iconName={currentQuestion < questions?.length - 1 ? "ArrowRight" : "Flag"}
                      iconPosition="right"
                      iconSize={16}
                    >
                      {currentQuestion < questions?.length - 1 ? "Next Question" : "Finish Quiz"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Score Card */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Current Score</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Points</span>
                  <span className="font-data font-bold text-accent">{score}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Streak</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="Flame" size={16} color="var(--color-warning)" />
                    <span className="font-data font-bold text-warning">{streak}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Hints Used</span>
                  <span className="font-data font-medium">{hintsUsed}</span>
                </div>
              </div>
            </div>

            {/* Question Progress */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Progress</h3>
              <div className="space-y-3">
                {questions?.map((q, index) => (
                  <div key={q?.id} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      index < currentQuestion 
                        ? answers?.[q?.id]?.correct 
                          ? 'bg-success text-success-foreground' 
                          : 'bg-error text-error-foreground'
                        : index === currentQuestion
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {index < currentQuestion ? (
                        <Icon name={answers?.[q?.id]?.correct ? "Check" : "X"} size={16} />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <span className={`text-sm ${
                      index === currentQuestion ? 'font-medium text-foreground' : 'text-muted-foreground'
                    }`}>
                      Question {index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizInterface;