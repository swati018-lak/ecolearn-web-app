import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AccountSettings = ({ student, onUpdateProfile }) => {
  const [activeSection, setActiveSection] = useState('personal');
  const [formData, setFormData] = useState({
    name: student?.name,
    email: student?.email,
    phone: student?.phone,
    school: student?.school,
    class: student?.class,
    bio: student?.bio || ''
  });
  
  const [notifications, setNotifications] = useState({
    achievements: true,
    challenges: true,
    reminders: false,
    leaderboard: true,
    email: false,
    sms: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    achievementsVisible: true,
    progressVisible: false,
    allowMessages: true
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field, checked) => {
    setNotifications(prev => ({ ...prev, [field]: checked }));
  };

  const handlePrivacyChange = (field, checked) => {
    setPrivacy(prev => ({ ...prev, [field]: checked }));
  };

  const settingSections = [
    { id: 'personal', label: 'Personal Info', icon: 'User' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'privacy', label: 'Privacy', icon: 'Shield' },
    { id: 'language', label: 'Language', icon: 'Globe' }
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' }
  ];

  const renderPersonalInfo = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          type="text"
          value={formData?.name}
          onChange={(e) => handleInputChange('name', e?.target?.value)}
          required
        />
        
        <Input
          label="Email Address"
          type="email"
          value={formData?.email}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          required
        />
        
        <Input
          label="Phone Number"
          type="tel"
          value={formData?.phone}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
        />
        
        <Input
          label="Class"
          type="text"
          value={formData?.class}
          onChange={(e) => handleInputChange('class', e?.target?.value)}
        />
      </div>
      
      <Input
        label="School Name"
        type="text"
        value={formData?.school}
        onChange={(e) => handleInputChange('school', e?.target?.value)}
        required
      />
      
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Bio</label>
        <textarea
          className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          rows={4}
          placeholder="Tell us about yourself and your environmental interests..."
          value={formData?.bio}
          onChange={(e) => handleInputChange('bio', e?.target?.value)}
        />
      </div>
      
      <Button variant="default" className="w-full sm:w-auto">
        Save Changes
      </Button>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-foreground mb-3">App Notifications</h4>
        <div className="space-y-3">
          <Checkbox
            label="Achievement unlocked"
            description="Get notified when you earn new badges"
            checked={notifications?.achievements}
            onChange={(e) => handleNotificationChange('achievements', e?.target?.checked)}
          />
          
          <Checkbox
            label="New challenges available"
            description="Be the first to know about new eco-challenges"
            checked={notifications?.challenges}
            onChange={(e) => handleNotificationChange('challenges', e?.target?.checked)}
          />
          
          <Checkbox
            label="Learning reminders"
            description="Daily reminders to continue your learning journey"
            checked={notifications?.reminders}
            onChange={(e) => handleNotificationChange('reminders', e?.target?.checked)}
          />
          
          <Checkbox
            label="Leaderboard updates"
            description="Weekly updates on your ranking and progress"
            checked={notifications?.leaderboard}
            onChange={(e) => handleNotificationChange('leaderboard', e?.target?.checked)}
          />
        </div>
      </div>
      
      <div>
        <h4 className="font-semibold text-foreground mb-3">Communication Preferences</h4>
        <div className="space-y-3">
          <Checkbox
            label="Email notifications"
            description="Receive important updates via email"
            checked={notifications?.email}
            onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
          />
          
          <Checkbox
            label="SMS notifications"
            description="Get urgent notifications via SMS"
            checked={notifications?.sms}
            onChange={(e) => handleNotificationChange('sms', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-foreground mb-3">Profile Visibility</h4>
        <div className="space-y-3">
          <Checkbox
            label="Public profile"
            description="Allow other students to view your profile"
            checked={privacy?.profileVisible}
            onChange={(e) => handlePrivacyChange('profileVisible', e?.target?.checked)}
          />
          
          <Checkbox
            label="Show achievements"
            description="Display your badges and certificates publicly"
            checked={privacy?.achievementsVisible}
            onChange={(e) => handlePrivacyChange('achievementsVisible', e?.target?.checked)}
          />
          
          <Checkbox
            label="Show learning progress"
            description="Allow others to see your learning statistics"
            checked={privacy?.progressVisible}
            onChange={(e) => handlePrivacyChange('progressVisible', e?.target?.checked)}
          />
        </div>
      </div>
      
      <div>
        <h4 className="font-semibold text-foreground mb-3">Communication</h4>
        <div className="space-y-3">
          <Checkbox
            label="Allow messages"
            description="Let other students send you messages"
            checked={privacy?.allowMessages}
            onChange={(e) => handlePrivacyChange('allowMessages', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );

  const renderLanguage = () => (
    <div className="space-y-4">
      <h4 className="font-semibold text-foreground mb-3">Select Language</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {languages?.map((lang) => (
          <div
            key={lang?.code}
            className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-smooth"
          >
            <span className="text-2xl">{lang?.flag}</span>
            <div>
              <div className="font-medium text-foreground">{lang?.name}</div>
              <div className="text-sm text-muted-foreground">{lang?.code?.toUpperCase()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'personal': return renderPersonalInfo();
      case 'notifications': return renderNotifications();
      case 'privacy': return renderPrivacy();
      case 'language': return renderLanguage();
      default: return renderPersonalInfo();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Settings Navigation */}
      <div className="lg:col-span-1">
        <div className="bg-card rounded-lg p-4 shadow-elevation-1 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Settings</h3>
          <nav className="space-y-1">
            {settingSections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-smooth
                  ${activeSection === section?.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }
                `}
              >
                <Icon name={section?.icon} size={16} />
                <span className="font-medium">{section?.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
      {/* Settings Content */}
      <div className="lg:col-span-3">
        <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;