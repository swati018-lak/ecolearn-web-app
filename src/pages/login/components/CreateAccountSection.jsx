import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CreateAccountSection = () => {
  const handleCreateAccount = () => {
    console.log('Navigate to registration page');
  };

  return (
    <div className="mt-8 p-6 bg-muted/30 rounded-lg border border-border">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Icon name="UserPlus" size={20} color="var(--color-primary)" />
          <h3 className="font-heading font-semibold text-lg text-foreground">
            New to EcoLearn?
          </h3>
        </div>
        
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Join thousands of students learning about environmental sustainability through interactive lessons and real-world challenges.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="BookOpen" size={16} color="var(--color-success)" />
            <span>Interactive Lessons</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Trophy" size={16} color="var(--color-accent)" />
            <span>Earn Eco-Points</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Users" size={16} color="var(--color-secondary)" />
            <span>Join Community</span>
          </div>
        </div>

        <Button
          variant="outline"
          size="default"
          onClick={handleCreateAccount}
          iconName="ArrowRight"
          iconPosition="right"
          className="mt-6"
        >
          Create Your Account
        </Button>
      </div>
    </div>
  );
};

export default CreateAccountSection;