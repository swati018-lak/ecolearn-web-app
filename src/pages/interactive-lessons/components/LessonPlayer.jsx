import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const LessonPlayer = ({ 
  lesson, 
  onComplete, 
  onNext, 
  onPrevious, 
  hasNext, 
  hasPrevious 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');
  const [showTranscript, setShowTranscript] = useState(false);
  const videoRef = useRef(null);

  const speedOptions = [0.5, 0.75, 1, 1.25, 1.5, 2];

  useEffect(() => {
    if (videoRef?.current) {
      videoRef.current.playbackRate = playbackSpeed;
      videoRef.current.volume = volume;
    }
  }, [playbackSpeed, volume]);

  const handlePlayPause = () => {
    if (videoRef?.current) {
      if (isPlaying) {
        videoRef?.current?.pause();
      } else {
        videoRef?.current?.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef?.current) {
      setCurrentTime(videoRef?.current?.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef?.current) {
      setDuration(videoRef?.current?.duration);
    }
  };

  const handleSeek = (e) => {
    const rect = e?.currentTarget?.getBoundingClientRect();
    const pos = (e?.clientX - rect?.left) / rect?.width;
    const time = pos * duration;
    if (videoRef?.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  const handleComplete = () => {
    onComplete(lesson?.id);
  };

  const renderContent = () => {
    switch (lesson?.type) {
      case 'video':
        return (
          <div className="relative bg-black rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              poster={lesson?.thumbnail}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleComplete}
            >
              <source src={lesson?.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* Video Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              {/* Progress Bar */}
              <div 
                className="w-full h-1 bg-white/30 rounded-full cursor-pointer mb-4"
                onClick={handleSeek}
              >
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-150"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handlePlayPause}
                    className="text-white hover:bg-white/20"
                  >
                    <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
                  </Button>

                  <div className="flex items-center space-x-2 text-white text-sm">
                    <span>{formatTime(currentTime)}</span>
                    <span>/</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Speed Control */}
                  <select
                    value={playbackSpeed}
                    onChange={(e) => setPlaybackSpeed(parseFloat(e?.target?.value))}
                    className="bg-white/20 text-white text-sm rounded px-2 py-1 border-none outline-none"
                  >
                    {speedOptions?.map(speed => (
                      <option key={speed} value={speed} className="text-black">
                        {speed}x
                      </option>
                    ))}
                  </select>

                  {/* Volume Control */}
                  <div className="flex items-center space-x-2">
                    <Icon name="Volume2" size={16} color="white" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => setVolume(parseFloat(e?.target?.value))}
                      className="w-16"
                    />
                  </div>

                  {/* Fullscreen */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={() => videoRef?.current?.requestFullscreen()}
                  >
                    <Icon name="Maximize" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'interactive':
        return (
          <div className="bg-card rounded-lg p-6">
            <div className="text-center mb-8">
              <Image 
                src={lesson?.thumbnail} 
                alt={lesson?.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="font-heading text-xl font-semibold mb-2">{lesson?.title}</h3>
              <p className="text-muted-foreground">{lesson?.description}</p>
            </div>
            {/* Interactive Elements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lesson?.interactiveElements?.map((element, index) => (
                <div key={index} className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="MousePointer" size={16} color="white" />
                    </div>
                    <h4 className="font-medium">{element?.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{element?.description}</p>
                  <Button variant="outline" size="sm">
                    Try Interactive Demo
                  </Button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'reading':
        return (
          <div className="bg-card rounded-lg p-8 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h1 className="font-heading text-3xl font-bold mb-6">{lesson?.title}</h1>
              
              {lesson?.content?.split('\n\n')?.map((paragraph, index) => (
                <p key={index} className="mb-4 text-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {lesson?.images?.map((image, index) => (
                <div key={index} className="my-8">
                  <Image 
                    src={image?.url} 
                    alt={image?.caption}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <p className="text-sm text-muted-foreground text-center mt-2 italic">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-card rounded-lg p-8 text-center">
            <Icon name="FileText" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
            <h3 className="font-heading text-xl font-semibold mb-2">Content Loading...</h3>
            <p className="text-muted-foreground">Please wait while we prepare your lesson.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Lesson Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Play" size={20} color="var(--color-primary)" />
              <h1 className="font-heading text-xl font-semibold">{lesson?.title}</h1>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={14} />
                <span>{lesson?.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Zap" size={14} color="var(--color-accent)" />
                <span className="font-medium">{lesson?.ecoPoints} points</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowNotes(!showNotes)}
              iconName="FileText"
              iconPosition="left"
              iconSize={14}
            >
              Notes
            </Button>
            
            {lesson?.transcript && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowTranscript(!showTranscript)}
                iconName="MessageSquare"
                iconPosition="left"
                iconSize={14}
              >
                Transcript
              </Button>
            )}
          </div>
        </div>
      </div>
      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Content */}
        <div className="flex-1 p-6">
          {renderContent()}
        </div>

        {/* Side Panel */}
        {(showNotes || showTranscript) && (
          <div className="w-80 bg-muted/30 border-l border-border p-4">
            {showNotes && (
              <div className="mb-6">
                <h3 className="font-heading font-semibold mb-3 flex items-center space-x-2">
                  <Icon name="FileText" size={16} />
                  <span>My Notes</span>
                </h3>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e?.target?.value)}
                  placeholder="Take notes while learning..."
                  className="w-full h-40 p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            )}

            {showTranscript && lesson?.transcript && (
              <div>
                <h3 className="font-heading font-semibold mb-3 flex items-center space-x-2">
                  <Icon name="MessageSquare" size={16} />
                  <span>Transcript</span>
                </h3>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {lesson?.transcript?.split('\n')?.map((line, index) => (
                    <p key={index} className="mb-2">{line}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Navigation Controls */}
      <div className="bg-card border-t border-border p-4">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={!hasPrevious}
            iconName="ChevronLeft"
            iconPosition="left"
            iconSize={16}
          >
            Previous Lesson
          </Button>

          <div className="flex items-center space-x-3">
            <Button
              variant="default"
              onClick={handleComplete}
              iconName="CheckCircle"
              iconPosition="left"
              iconSize={16}
            >
              Mark Complete
            </Button>

            <Button
              variant="default"
              onClick={onNext}
              disabled={!hasNext}
              iconName="ChevronRight"
              iconPosition="right"
              iconSize={16}
            >
              Next Lesson
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPlayer;