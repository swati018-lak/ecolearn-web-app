import React from 'react';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import CreateAccountSection from './components/CreateAccountSection';

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Main Login Card */}
          <div className="bg-card rounded-2xl shadow-elevation-3 p-8 border border-border">
            {/* Header Section */}
            <LoginHeader />

            {/* Login Form */}
            <LoginForm />

            {/* Social Login Options */}
            <div className="mt-8">
              <SocialLogin />
            </div>
          </div>

          {/* Create Account Section */}
          <CreateAccountSection />

          {/* Footer */}
          <div className="text-center mt-8 space-y-2">
            <p className="text-xs text-muted-foreground">
              By signing in, you agree to our Terms of Service and Privacy Policy
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} EcoLearn. All rights reserved.
            </p>
          </div>
        </div>
      </div>
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-20 h-20 bg-success/5 rounded-full blur-xl"></div>
        <div className="absolute top-1/4 right-20 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-secondary/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-accent/5 rounded-full blur-lg"></div>
      </div>
    </div>
  );
};

export default LoginPage;