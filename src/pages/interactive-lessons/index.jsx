import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionButton from '../../components/ui/QuickActionButton';
import LessonSidebar from './components/LessonSidebar';
import LessonPlayer from './components/LessonPlayer';
import ProgressHeader from './components/ProgressHeader';
import VoiceAssistant from './components/VoiceAssistant';
import QuickActions from './components/QuickActions';

const InteractiveLessons = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentModuleId, setCurrentModuleId] = useState('module-1');
  const [currentLessonId, setCurrentLessonId] = useState('lesson-1-1');
  const [bookmarkedLessons, setBookmarkedLessons] = useState(new Set(['lesson-1-2']));

  // Mock data for modules and lessons
  const modules = [
    {
      id: 'module-1',
      title: 'Climate Change Fundamentals',
      status: 'in-progress',
      progress: 65,
      completedLessons: 3,
      totalLessons: 5,
      lessons: [
        {
          id: 'lesson-1-1',
          title: 'Understanding Global Warming',
          duration: '12 min',
          ecoPoints: 50,
          status: 'completed',
          type: 'video',
          videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
          thumbnail: 'https://images.unsplash.com/photo-1569163139394-de44cb5894c6?w=800&h=450&fit=crop',
          description: 'Learn about the science behind global warming and its impact on our planet.',
          transcript: `Welcome to our lesson on understanding global warming.\n\nGlobal warming refers to the long-term increase in Earth's average surface temperature due to human activities and natural factors.\n\nThe primary cause is the enhanced greenhouse effect, where greenhouse gases trap heat in the atmosphere.\n\nKey greenhouse gases include carbon dioxide, methane, and nitrous oxide.\n\nThese gases are released through burning fossil fuels, deforestation, and industrial processes.`,
          completionPercentage: 100
        },
        {
          id: 'lesson-1-2',title: 'Greenhouse Effect Explained',duration: '15 min',ecoPoints: 60,status: 'in-progress',type: 'interactive',thumbnail: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?w=800&h=450&fit=crop',description: 'Interactive exploration of how greenhouse gases trap heat in our atmosphere.',
          interactiveElements: [
            {
              title: 'Greenhouse Gas Simulator',description: 'Adjust CO2 levels and see the temperature change in real-time.'
            },
            {
              title: 'Atmosphere Layers',description: 'Explore different layers of atmosphere and their roles.'
            }
          ],
          completionPercentage: 45
        },
        {
          id: 'lesson-1-3',title: 'Carbon Footprint Basics',duration: '10 min',ecoPoints: 40,status: 'available',type: 'reading',thumbnail: 'https://images.pixabay.com/photo/2013/07/12/18/20/footprint-153207_1280.png?w=800&h=450&fit=crop',description: 'Understanding your personal carbon footprint and ways to reduce it.',
          content: `A carbon footprint represents the total amount of greenhouse gases produced directly and indirectly by human activities, usually expressed in equivalent tons of carbon dioxide (CO2).\n\nYour personal carbon footprint includes emissions from:\n- Transportation (cars, flights, public transport)\n- Home energy use (electricity, heating, cooling)\n- Food consumption and diet choices\n- Shopping and consumption habits\n- Waste production and disposal\n\nCalculating your carbon footprint helps identify areas where you can make the biggest impact in reducing emissions.\n\nSimple ways to reduce your carbon footprint:\n1. Use public transportation or bike instead of driving\n2. Switch to renewable energy sources\n3. Eat more plant-based meals\n4. Reduce, reuse, and recycle\n5. Buy local and seasonal products`,
          images: [
            {
              url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=400&fit=crop',caption: 'Transportation is one of the largest contributors to personal carbon footprints'
            }
          ],
          completionPercentage: 0
        },
        {
          id: 'lesson-1-4',title: 'Renewable Energy Sources',duration: '18 min',ecoPoints: 70,status: 'locked',type: 'video',thumbnail: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&h=450&fit=crop',description: 'Explore solar, wind, hydro, and other renewable energy technologies.',
          completionPercentage: 0
        },
        {
          id: 'lesson-1-5',title: 'Climate Action Plans',duration: '20 min',ecoPoints: 80,status: 'locked',type: 'interactive',thumbnail: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?w=800&h=450&fit=crop',description: 'Create your personal climate action plan with measurable goals.',
          completionPercentage: 0
        }
      ]
    },
    {
      id: 'module-2',title: 'Biodiversity & Ecosystems',status: 'available',
      progress: 0,
      completedLessons: 0,
      totalLessons: 4,
      lessons: [
        {
          id: 'lesson-2-1',title: 'What is Biodiversity?',duration: '14 min',ecoPoints: 55,status: 'available',type: 'video',thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop',description: 'Understanding the variety of life on Earth and why it matters.',
          completionPercentage: 0
        },
        {
          id: 'lesson-2-2',title: 'Ecosystem Services',duration: '16 min',ecoPoints: 65,status: 'locked',type: 'interactive',thumbnail: 'https://images.pixabay.com/photo/2016/11/29/05/45/astronomy-1867616_1280.jpg?w=800&h=450&fit=crop',description: 'How ecosystems provide essential services for human survival.',
          completionPercentage: 0
        }
      ]
    },
    {
      id: 'module-3',title: 'Sustainable Living',status: 'locked',
      progress: 0,
      completedLessons: 0,
      totalLessons: 6,
      lessons: [
        {
          id: 'lesson-3-1',title: 'Zero Waste Lifestyle',duration: '12 min',ecoPoints: 45,status: 'locked',type: 'reading',thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=450&fit=crop',description: 'Practical steps to minimize waste in your daily life.',
          completionPercentage: 0
        }
      ]
    }
  ];

  // Get current module and lesson
  const currentModule = modules?.find(m => m?.id === currentModuleId);
  const currentLesson = currentModule?.lessons?.find(l => l?.id === currentLessonId);

  // Session statistics
  const sessionStats = {
    completionPercentage: currentLesson?.completionPercentage || 0,
    estimatedTimeRemaining: '12 min',
    earnedPoints: 125,
  };

  // Calculate total progress
  const totalProgress = Math.round(
    modules?.reduce((acc, mod) => acc + mod?.progress, 0) / modules?.length
  );

  useEffect(() => {
    // Update URL params when lesson changes
    setSearchParams({ 
      module: currentModuleId, 
      lesson: currentLessonId 
    });
  }, [currentModuleId, currentLessonId, setSearchParams]);

  useEffect(() => {
    // Read URL params on component mount
    const moduleParam = searchParams?.get('module');
    const lessonParam = searchParams?.get('lesson');
    
    if (moduleParam) setCurrentModuleId(moduleParam);
    if (lessonParam) setCurrentLessonId(lessonParam);
  }, [searchParams]);

  const handleModuleSelect = (moduleId) => {
    setCurrentModuleId(moduleId);
    const module = modules?.find(m => m?.id === moduleId);
    if (module?.lessons?.length > 0) {
      setCurrentLessonId(module.lessons?.[0]?.id);
    }
  };

  const handleLessonSelect = (lessonId) => {
    setCurrentLessonId(lessonId);
  };

  const handleLessonComplete = (lessonId) => {
    console.log('Lesson completed:', lessonId);
    // Update lesson status and progress
    // Award eco-points
    // Check for achievements
  };

  const handleNextLesson = () => {
    const currentModuleIndex = modules?.findIndex(m => m?.id === currentModuleId);
    const currentLessonIndex = currentModule?.lessons?.findIndex(l => l?.id === currentLessonId);
    
    if (currentLessonIndex < currentModule?.lessons?.length - 1) {
      // Next lesson in same module
      setCurrentLessonId(currentModule?.lessons?.[currentLessonIndex + 1]?.id);
    } else if (currentModuleIndex < modules?.length - 1) {
      // First lesson of next module
      const nextModule = modules?.[currentModuleIndex + 1];
      setCurrentModuleId(nextModule?.id);
      setCurrentLessonId(nextModule?.lessons?.[0]?.id);
    }
  };

  const handlePreviousLesson = () => {
    const currentModuleIndex = modules?.findIndex(m => m?.id === currentModuleId);
    const currentLessonIndex = currentModule?.lessons?.findIndex(l => l?.id === currentLessonId);
    
    if (currentLessonIndex > 0) {
      // Previous lesson in same module
      setCurrentLessonId(currentModule?.lessons?.[currentLessonIndex - 1]?.id);
    } else if (currentModuleIndex > 0) {
      // Last lesson of previous module
      const prevModule = modules?.[currentModuleIndex - 1];
      setCurrentModuleId(prevModule?.id);
      setCurrentLessonId(prevModule?.lessons?.[prevModule?.lessons?.length - 1]?.id);
    }
  };

  const hasNextLesson = () => {
    const currentModuleIndex = modules?.findIndex(m => m?.id === currentModuleId);
    const currentLessonIndex = currentModule?.lessons?.findIndex(l => l?.id === currentLessonId);
    
    return (currentLessonIndex < currentModule?.lessons?.length - 1) || 
           (currentModuleIndex < modules?.length - 1);
  };

  const hasPreviousLesson = () => {
    const currentModuleIndex = modules?.findIndex(m => m?.id === currentModuleId);
    const currentLessonIndex = currentModule?.lessons?.findIndex(l => l?.id === currentLessonId);
    
    return (currentLessonIndex > 0) || (currentModuleIndex > 0);
  };

  const handleVoiceCommand = (command) => {
    switch (command) {
      case 'next':
        if (hasNextLesson()) handleNextLesson();
        break;
      case 'previous':
        if (hasPreviousLesson()) handlePreviousLesson();
        break;
      case 'dashboard': navigate('/student-dashboard');
        break;
      case 'complete':
        handleLessonComplete(currentLessonId);
        break;
      case 'help':
        // Help is handled in VoiceAssistant component
        break;
      default:
        console.log('Voice command:', command);
    }
  };

  const handleBookmark = (lessonId) => {
    const newBookmarks = new Set(bookmarkedLessons);
    if (newBookmarks?.has(lessonId)) {
      newBookmarks?.delete(lessonId);
    } else {
      newBookmarks?.add(lessonId);
    }
    setBookmarkedLessons(newBookmarks);
  };

  const handleShare = (platform) => {
    console.log('Sharing lesson via:', platform);
  };

  const handleDownload = (type) => {
    console.log('Downloading:', type);
  };

  const handleQuiz = (lessonId) => {
    navigate(`/quiz-center?lesson=${lessonId}`);
  };

  if (!currentLesson) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h2 className="font-heading text-xl font-semibold mb-2">Lesson Not Found</h2>
            <p className="text-muted-foreground">The requested lesson could not be loaded.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        {/* Progress Header */}
        <ProgressHeader
          currentModule={currentModule}
          currentLesson={currentLesson}
          sessionStats={sessionStats}
          totalProgress={totalProgress}
        />

        {/* Breadcrumb */}
        <div className="px-6 py-2 bg-card border-b border-border">
          <Breadcrumb />
        </div>

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <LessonSidebar
            modules={modules}
            currentModuleId={currentModuleId}
            currentLessonId={currentLessonId}
            onModuleSelect={handleModuleSelect}
            onLessonSelect={handleLessonSelect}
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          />

          {/* Main Learning Area */}
          <div className="flex-1 flex">
            <LessonPlayer
              lesson={currentLesson}
              onComplete={handleLessonComplete}
              onNext={handleNextLesson}
              onPrevious={handlePreviousLesson}
              hasNext={hasNextLesson()}
              hasPrevious={hasPreviousLesson()}
            />

            {/* Quick Actions Panel - Hidden on mobile */}
            <div className="hidden lg:block w-72 p-4 bg-muted/30 border-l border-border overflow-y-auto">
              <QuickActions
                lesson={currentLesson}
                onBookmark={handleBookmark}
                onShare={handleShare}
                onDownload={handleDownload}
                onQuiz={handleQuiz}
                isBookmarked={bookmarkedLessons?.has(currentLessonId)}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Voice Assistant */}
      <VoiceAssistant
        onCommand={handleVoiceCommand}
        isEnabled={true}
      />
      {/* Quick Action Button */}
      <QuickActionButton />
    </div>
  );
};

export default InteractiveLessons;