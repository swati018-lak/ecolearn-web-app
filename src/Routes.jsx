import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LoginPage from './pages/login';
import StudentProfile from './pages/student-profile';
import InteractiveLessons from './pages/interactive-lessons';
import StudentDashboard from './pages/student-dashboard';
import QuizCenter from './pages/quiz-center';
import Leaderboards from './pages/leaderboards';
import MiniGamesHub from './pages/mini-games-hub';
import GamePlayerInterface from './pages/game-player-interface';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<InteractiveLessons />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/interactive-lessons" element={<InteractiveLessons />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/quiz-center" element={<QuizCenter />} />
        <Route path="/leaderboards" element={<Leaderboards />} />
        <Route path="/mini-games-hub" element={<MiniGamesHub />} />
        <Route path="/game-player-interface" element={<GamePlayerInterface />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;