import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardHome } from './components/DashboardHome';
import { AssessmentInstructions } from './components/AssessmentInstructions';
import { GameSession } from './components/GameSession';
import { ResultsPage } from './components/ResultsPage';
import { MyAssessments } from './components/MyAssessments';
import { CompletedResults } from './components/CompletedResults';
import { Support } from './components/Support';
import { ProfileSettings } from './components/ProfileSettings';
import { JobPostings } from './components/JobPostings';
import './App.css';

type Page = 'login' | 'dashboard' | 'my-assessments' | 'jobs' | 'completed-results' | 'support' | 'profile' | 'assessment-instructions' | 'game-session' | 'results';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'completed';
  type: string;
  duration: number;
  completedAt?: string;
  score?: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [user, setUser] = useState<User | null>(null);
  const [currentAssessment, setCurrentAssessment] = useState<Assessment | null>(null);
  const [gameProgress, setGameProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds
  
  const mockAssessments: Assessment[] = [
    {
      id: '1',
      title: 'Cognitive Assessment',
      description: 'Test your problem-solving and analytical thinking skills',
      status: 'not-started',
      type: 'Cognitive',
      duration: 30
    },
    {
      id: '2',
      title: 'Personality Assessment',
      description: 'Discover your work style and personality traits',
      status: 'in-progress',
      type: 'Personality',
      duration: 25
    },
    {
      id: '3',
      title: 'Technical Skills Test',
      description: 'Evaluate your technical knowledge and expertise',
      status: 'completed',
      type: 'Technical',
      duration: 45,
      completedAt: '2024-01-15',
      score: 85
    }
  ];

  const handleLogin = (email: string, password: string) => {
    // Mock login
    setUser({
      id: '1',
      name: 'Jack Snyder',
      email: email,
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=2'
    });
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
  };

  const startAssessment = (assessment: Assessment) => {
    setCurrentAssessment(assessment);
    setCurrentPage('assessment-instructions');
  };

  const beginGame = () => {
    setCurrentPage('game-session');
    // Start timer
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setCurrentPage('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const completeAssessment = () => {
    setCurrentPage('results');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      
      case 'dashboard':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="dashboard" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <DashboardHome 
              assessments={mockAssessments} 
              onStartAssessment={startAssessment}
            />
          </DashboardLayout>
        );
      
      case 'my-assessments':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="my-assessments" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <MyAssessments assessments={mockAssessments} onStartAssessment={startAssessment} />
          </DashboardLayout>
        );
      
      case 'jobs':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="jobs" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <JobPostings />
          </DashboardLayout>
        );
      
      case 'completed-results':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="completed-results" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <CompletedResults assessments={mockAssessments.filter(a => a.status === 'completed')} />
          </DashboardLayout>
        );
      
      case 'support':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="support" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <Support />
          </DashboardLayout>
        );
      
      case 'profile':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="profile" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <ProfileSettings user={user!} />
          </DashboardLayout>
        );
      
      case 'assessment-instructions':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="dashboard" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <AssessmentInstructions 
              assessment={currentAssessment!} 
              onBegin={beginGame}
              onBack={() => setCurrentPage('dashboard')}
            />
          </DashboardLayout>
        );
      
      case 'game-session':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="dashboard" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <GameSession 
              assessment={currentAssessment!}
              progress={gameProgress}
              timeRemaining={timeRemaining}
              onComplete={completeAssessment}
            />
          </DashboardLayout>
        );
      
      case 'results':
        return (
          <DashboardLayout 
            user={user!} 
            currentPage="dashboard" 
            onNavigate={navigateToPage}
            onLogout={handleLogout}
          >
            <ResultsPage 
              assessment={currentAssessment!}
              score={Math.floor(Math.random() * 30) + 70}
              onBackToDashboard={() => setCurrentPage('dashboard')}
            />
          </DashboardLayout>
        );
      
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {renderPage()}
    </div>
  );
}

export default App;