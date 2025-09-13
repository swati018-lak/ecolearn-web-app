import React, { useState, useEffect, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceAssistant = ({ onCommand, isEnabled = true }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onstart = () => {
        setIsListening(true);
        setError(null);
        setIsRetrying(false);
      };

      recognitionInstance.onresult = (event) => {
        const current = event?.resultIndex;
        const transcriptResult = event?.results?.[current]?.[0]?.transcript;
        setTranscript(transcriptResult);

        if (event?.results?.[current]?.isFinal) {
          handleVoiceCommand(transcriptResult);
        }
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
        setTranscript('');
        
        // Reset retry count on successful completion
        if (!error) {
          setRetryCount(0);
        }
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event?.error);
        setIsListening(false);
        setTranscript('');
        
        // Handle specific error types
        const errorType = event?.error;
        let errorMessage = '';
        let shouldRetry = false;
        
        switch (errorType) {
          case 'network':
            errorMessage = 'Network connection required for speech recognition. Please check your internet connection.';
            shouldRetry = true;
            break;
          case 'not-allowed':
            errorMessage = 'Microphone access denied. Please allow microphone access in your browser settings.';
            break;
          case 'no-speech':
            errorMessage = 'No speech detected. Please try speaking again.';
            shouldRetry = true;
            break;
          case 'audio-capture':
            errorMessage = 'Audio capture failed. Please check your microphone.';
            break;
          case 'aborted':
            errorMessage = 'Speech recognition was cancelled.';
            break;
          case 'service-not-allowed':
            errorMessage = 'Speech recognition service not available.';
            break;
          default:
            errorMessage = `Speech recognition error: ${errorType}. Please try again.`;
            shouldRetry = true;
        }
        
        setError({ type: errorType, message: errorMessage, canRetry: shouldRetry });
        
        // Auto-retry for network errors (max 3 attempts)
        if (errorType === 'network' && retryCount < 2) {
          setTimeout(() => {
            handleRetry();
          }, 2000);
        }
      };

      setRecognition(recognitionInstance);
    }
  }, [retryCount]);

  const handleRetry = useCallback(() => {
    if (retryCount < 3) {
      setIsRetrying(true);
      setRetryCount(prev => prev + 1);
      setError(null);
      
      setTimeout(() => {
        if (recognition && !isListening) {
          recognition?.start();
        }
      }, 1000);
    }
  }, [recognition, isListening, retryCount]);

  const handleVoiceCommand = (command) => {
    const lowerCommand = command?.toLowerCase();
    
    // Define voice commands
    const commands = {
      'next lesson': () => onCommand('next'),
      'previous lesson': () => onCommand('previous'),
      'play video': () => onCommand('play'),
      'pause video': () => onCommand('pause'),
      'show notes': () => onCommand('notes'),
      'hide notes': () => onCommand('hideNotes'),
      'show transcript': () => onCommand('transcript'),
      'mark complete': () => onCommand('complete'),
      'go to dashboard': () => onCommand('dashboard'),
      'help': () => onCommand('help')
    };

    // Find matching command
    for (const [key, action] of Object.entries(commands)) {
      if (lowerCommand?.includes(key)) {
        action();
        speak(`Executing ${key}`);
        return;
      }
    }

    // If no command matched
    speak("Sorry, I didn't understand that command. Try saying 'help' for available commands.");
  };

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if (recognition && !isListening) {
      setError(null);
      setIsRetrying(false);
      recognition?.start();
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      recognition?.stop();
    }
  };

  const clearError = () => {
    setError(null);
    setRetryCount(0);
    setIsRetrying(false);
  };

  const showHelp = () => {
    const helpText = `Available voice commands: Next lesson, Previous lesson, Play video, Pause video, Show notes, Show transcript, Mark complete, Go to dashboard. Try saying any of these commands.`;
    speak(helpText);
  };

  // Check if HTTPS is being used (required for speech recognition in production)
  const isSecureContext = window?.location?.protocol === 'https:' || window?.location?.hostname === 'localhost';

  if (!isSupported || !isEnabled) {
    return null;
  }

  if (!isSecureContext) {
    return (
      <div className="fixed bottom-20 right-6 z-30">
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-2 max-w-64">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={16} className="text-yellow-500" />
            <span className="font-caption text-sm font-medium">HTTPS Required</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Speech recognition requires a secure connection (HTTPS) to work.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 right-6 z-30">
      <div className="relative">
        {/* Voice Assistant Button */}
        <Button
          variant={isListening ? "default" : "outline"}
          size="icon"
          onClick={isListening ? stopListening : startListening}
          className={`
            w-12 h-12 rounded-full shadow-elevation-3 transition-all duration-300
            ${isListening ? 'animate-pulse bg-accent hover:bg-accent/90' : 'hover:scale-105'}
            ${error ? 'border-red-300 hover:border-red-400' : ''}
          `}
          disabled={isRetrying}
        >
          <Icon 
            name={isListening ? "MicOff" : error ? "AlertCircle" : "Mic"} 
            size={20} 
            color={isListening ? "white" : error ? "rgb(239 68 68)" : "var(--color-primary)"} 
          />
        </Button>

        {/* Listening Indicator */}
        {isListening && (
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-3 shadow-elevation-2 min-w-48">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="font-caption text-sm font-medium">Listening...</span>
            </div>
            {transcript && (
              <p className="text-xs text-muted-foreground italic">"{transcript}"</p>
            )}
          </div>
        )}

        {/* Retry Indicator */}
        {isRetrying && (
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-3 shadow-elevation-2 min-w-48">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-spin" />
              <span className="font-caption text-sm font-medium">Retrying... ({retryCount}/3)</span>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && !isRetrying && (
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-card border border-red-200 rounded-lg p-3 shadow-elevation-2 min-w-64 max-w-80">
            <div className="flex items-start space-x-2 mb-2">
              <Icon name="AlertCircle" size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <span className="font-caption text-sm font-medium text-red-700">Speech Recognition Error</span>
                <p className="text-xs text-muted-foreground mt-1">{error?.message}</p>
              </div>
              <button
                onClick={clearError}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon name="X" size={14} />
              </button>
            </div>
            {error?.canRetry && (
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                  className="text-xs h-6 px-2"
                  disabled={retryCount >= 3}
                >
                  <Icon name="RotateCcw" size={12} className="mr-1" />
                  {retryCount >= 3 ? 'Max Retries' : 'Retry'}
                </Button>
                {error?.type === 'network' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window?.location?.reload()}
                    className="text-xs h-6 px-2"
                  >
                    <Icon name="RefreshCw" size={12} className="mr-1" />
                    Reload
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Help Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={showHelp}
          className="absolute -top-14 left-0 w-8 h-8 text-muted-foreground hover:text-foreground"
        >
          <Icon name="HelpCircle" size={16} />
        </Button>

        {/* Network Status Indicator */}
        {!navigator?.onLine && (
          <div className="absolute -top-6 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
        )}

        {/* Floating Animation Ring */}
        {!error && (
          <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping opacity-75 pointer-events-none" />
        )}
      </div>
    </div>
  );
};

export default VoiceAssistant;