import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ 
  lesson, 
  onBookmark, 
  onShare, 
  onDownload, 
  onQuiz,
  isBookmarked = false 
}) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);

  const shareOptions = [
    { name: 'Copy Link', icon: 'Link', action: () => handleShare('link') },
    { name: 'WhatsApp', icon: 'MessageCircle', action: () => handleShare('whatsapp') },
    { name: 'Email', icon: 'Mail', action: () => handleShare('email') },
    { name: 'Twitter', icon: 'Twitter', action: () => handleShare('twitter') }
  ];

  const downloadOptions = [
    { name: 'Lesson Notes', icon: 'FileText', action: () => handleDownload('notes') },
    { name: 'Resources', icon: 'Download', action: () => handleDownload('resources') },
    { name: 'Transcript', icon: 'MessageSquare', action: () => handleDownload('transcript') }
  ];

  const handleShare = (platform) => {
    const shareData = {
      title: lesson?.title,
      text: `Check out this environmental lesson: ${lesson?.title}`,
      url: window.location?.href
    };

    switch (platform) {
      case 'link':
        navigator.clipboard?.writeText(window.location?.href);
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareData?.text + ' ' + shareData?.url)}`);
        break;
      case 'email':
        window.open(`mailto:?subject=${encodeURIComponent(shareData?.title)}&body=${encodeURIComponent(shareData?.text + '\n\n' + shareData?.url)}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData?.text)}&url=${encodeURIComponent(shareData?.url)}`);
        break;
      default:
        if (navigator.share) {
          navigator.share(shareData);
        }
    }

    onShare(platform);
    setShowShareMenu(false);
  };

  const handleDownload = (type) => {
    onDownload(type);
    setShowDownloadMenu(false);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-elevation-1">
      <h3 className="font-heading font-semibold mb-4 flex items-center space-x-2">
        <Icon name="Zap" size={16} color="var(--color-primary)" />
        <span>Quick Actions</span>
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {/* Bookmark */}
        <Button
          variant={isBookmarked ? "default" : "outline"}
          size="sm"
          onClick={() => onBookmark(lesson?.id)}
          iconName={isBookmarked ? "BookmarkCheck" : "Bookmark"}
          iconPosition="left"
          iconSize={14}
          className="justify-start"
        >
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </Button>

        {/* Take Quiz */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => onQuiz(lesson?.id)}
          iconName="Brain"
          iconPosition="left"
          iconSize={14}
          className="justify-start"
        >
          Take Quiz
        </Button>

        {/* Share */}
        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowShareMenu(!showShareMenu)}
            iconName="Share2"
            iconPosition="left"
            iconSize={14}
            className="justify-start w-full"
          >
            Share
          </Button>

          {showShareMenu && (
            <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-elevation-2 z-20 min-w-40">
              {shareOptions?.map((option) => (
                <button
                  key={option?.name}
                  onClick={option?.action}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm hover:bg-muted transition-smooth first:rounded-t-lg last:rounded-b-lg"
                >
                  <Icon name={option?.icon} size={14} />
                  <span>{option?.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Download */}
        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDownloadMenu(!showDownloadMenu)}
            iconName="Download"
            iconPosition="left"
            iconSize={14}
            className="justify-start w-full"
          >
            Download
          </Button>

          {showDownloadMenu && (
            <div className="absolute top-full right-0 mt-2 bg-card border border-border rounded-lg shadow-elevation-2 z-20 min-w-40">
              {downloadOptions?.map((option) => (
                <button
                  key={option?.name}
                  onClick={option?.action}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm hover:bg-muted transition-smooth first:rounded-t-lg last:rounded-b-lg"
                >
                  <Icon name={option?.icon} size={14} />
                  <span>{option?.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Achievement Progress */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="font-caption text-sm font-medium">Lesson Achievement</span>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={12} color="var(--color-accent)" />
            <span className="font-data text-xs font-bold text-accent">{lesson?.ecoPoints}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-accent to-warning transition-all duration-500"
              style={{ width: `${lesson?.completionPercentage || 0}%` }}
            />
          </div>
          <span className="font-data text-xs text-muted-foreground">
            {lesson?.completionPercentage || 0}%
          </span>
        </div>
      </div>
      {/* Related Actions */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="font-caption text-xs text-muted-foreground mb-3">Related Actions</p>
        <div className="flex flex-wrap gap-2">
          <button className="px-2 py-1 bg-muted/50 rounded text-xs hover:bg-muted transition-smooth">
            View Certificate
          </button>
          <button className="px-2 py-1 bg-muted/50 rounded text-xs hover:bg-muted transition-smooth">
            Join Discussion
          </button>
          <button className="px-2 py-1 bg-muted/50 rounded text-xs hover:bg-muted transition-smooth">
            Report Issue
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;