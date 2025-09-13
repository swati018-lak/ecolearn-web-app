import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ShareableCard = ({ student, achievement }) => {
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async (platform) => {
    setIsSharing(true);
    
    const shareText = `🌱 Just earned "${achievement?.title}" on EcoLearn! 🏆\n\nI've planted ${student?.impact?.treesPlanted} trees, reduced ${student?.impact?.wasteReduced}kg waste, and saved ${student?.impact?.energySaved}kWh energy!\n\nJoin me in making our planet greener! 🌍`;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location?.href)}&quote=${encodeURIComponent(shareText)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location?.href)}`
    };

    if (platform === 'copy') {
      try {
        await navigator.clipboard?.writeText(shareText);
        alert('Achievement details copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    } else {
      window.open(shareUrls?.[platform], '_blank', 'width=600,height=400');
    }
    
    setTimeout(() => setIsSharing(false), 1000);
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 via-success/5 to-accent/10 rounded-xl p-6 border border-border">
      {/* Card Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto mb-3 bg-success rounded-full flex items-center justify-center">
          <Icon name="Award" size={32} color="white" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">Share Your Achievement!</h3>
        <p className="text-muted-foreground">Let others know about your environmental impact</p>
      </div>
      {/* Achievement Preview */}
      <div className="bg-white rounded-lg p-4 mb-6 shadow-elevation-1">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-success">
            <Image 
              src={student?.avatar} 
              alt={student?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{student?.name}</h4>
            <p className="text-sm text-muted-foreground">Level {student?.level} Eco-Warrior</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-success/10 to-primary/10 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Trophy" size={20} color="var(--color-success)" />
            <span className="font-semibold text-success">{achievement?.title}</span>
          </div>
          <p className="text-sm text-muted-foreground">{achievement?.description}</p>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="font-data text-lg font-bold text-success">{student?.impact?.treesPlanted}</div>
            <div className="text-xs text-muted-foreground">Trees Planted</div>
          </div>
          <div>
            <div className="font-data text-lg font-bold text-secondary">{student?.impact?.wasteReduced}kg</div>
            <div className="text-xs text-muted-foreground">Waste Reduced</div>
          </div>
          <div>
            <div className="font-data text-lg font-bold text-warning">{student?.impact?.energySaved}kWh</div>
            <div className="text-xs text-muted-foreground">Energy Saved</div>
          </div>
        </div>
      </div>
      {/* Share Buttons */}
      <div className="space-y-3">
        <h4 className="font-semibold text-foreground text-center">Share on</h4>
        
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => handleShare('whatsapp')}
            disabled={isSharing}
            iconName="MessageCircle"
            iconPosition="left"
            iconSize={16}
            className="bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
          >
            WhatsApp
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('twitter')}
            disabled={isSharing}
            iconName="Twitter"
            iconPosition="left"
            iconSize={16}
            className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
          >
            Twitter
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('facebook')}
            disabled={isSharing}
            iconName="Facebook"
            iconPosition="left"
            iconSize={16}
            className="bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100"
          >
            Facebook
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('linkedin')}
            disabled={isSharing}
            iconName="Linkedin"
            iconPosition="left"
            iconSize={16}
            className="bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100"
          >
            LinkedIn
          </Button>
        </div>
        
        <Button
          variant="ghost"
          onClick={() => handleShare('copy')}
          disabled={isSharing}
          iconName="Copy"
          iconPosition="left"
          iconSize={16}
          className="w-full"
        >
          Copy to Clipboard
        </Button>
      </div>
    </div>
  );
};

export default ShareableCard;