import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Assessment } from '../App';
import { 
  Clock, 
  Shield, 
  Eye, 
  Pause, 
  SkipForward,
  AlertTriangle,
  Camera,
  Volume2
} from 'lucide-react';

interface GameSessionProps {
  assessment: Assessment;
  progress: number;
  timeRemaining: number;
  onComplete: () => void;
}

export function GameSession({ assessment, progress, timeRemaining, onComplete }: GameSessionProps) {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [totalQuestions] = useState(25);
  const [isFullscreen, setIsFullscreen] = useState(true);
  const [warningCount, setWarningCount] = useState(0);
  const [showQuestion, setShowQuestion] = useState(true);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (currentQuestion / totalQuestions) * 100;

  const handleNextQuestion = () => {
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleTabSwitch = () => {
    setWarningCount(prev => prev + 1);
    if (warningCount >= 2) {
      // Auto-submit assessment after 3 warnings
      onComplete();
    }
  };

  // Mock questions for the cognitive assessment
  const mockQuestions = [
    {
      type: 'pattern',
      question: 'Which shape completes the pattern?',
      options: ['A', 'B', 'C', 'D']
    },
    {
      type: 'logic',
      question: 'If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are definitely Lazzies?',
      options: ['True', 'False', 'Cannot be determined']
    },
    {
      type: 'numerical',
      question: 'What is the next number in the sequence: 2, 6, 18, 54, ?',
      options: ['108', '162', '216', '270']
    }
  ];

  const currentQuestionData = mockQuestions[currentQuestion % mockQuestions.length];

  useEffect(() => {
    // Listen for tab switch events
    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleTabSwitch();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [warningCount]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Status Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <span className="font-mono text-lg font-semibold text-slate-800">
                {formatTime(timeRemaining)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-600">Progress:</span>
              <div className="w-48">
                <Progress value={progressPercentage} className="h-2" />
              </div>
              <span className="text-sm font-medium text-slate-800">
                {currentQuestion}/{totalQuestions}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Security Indicators */}
            <div className="flex items-center space-x-2">
              <Badge variant={isFullscreen ? "default" : "destructive"} className="text-xs">
                <Eye className="h-3 w-3 mr-1" />
                {isFullscreen ? 'Monitored' : 'Warning'}
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Camera className="h-3 w-3 mr-1" />
                Recording
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Volume2 className="h-3 w-3 mr-1" />
                Audio On
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Alerts */}
      {warningCount > 0 && (
        <Alert className="mx-6 mt-4 border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-red-800">
            Warning {warningCount}/3: Tab switching detected. Assessment will be auto-submitted after 3 warnings.
          </AlertDescription>
        </Alert>
      )}

      {/* Assessment Security Notice */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200 px-6 py-3">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-2 text-sm text-blue-800">
            <Shield className="h-4 w-4" />
            <span>
              This assessment is being monitored. Please remain focused and avoid switching tabs or applications.
            </span>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Area */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-xl bg-white min-h-[600px]">
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Question Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Badge className="bg-blue-100 text-blue-800">
                        Question {currentQuestion}
                      </Badge>
                      <span className="text-sm text-slate-500">
                        {currentQuestionData.type.charAt(0).toUpperCase() + currentQuestionData.type.slice(1)} Reasoning
                      </span>
                    </div>
                    <div className="text-sm text-slate-500">
                      {totalQuestions - currentQuestion} remaining
                    </div>
                  </div>

                  {/* Mock Game/Question Content */}
                  {currentQuestionData.type === 'pattern' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold text-slate-800">
                        {currentQuestionData.question}
                      </h3>
                      
                      {/* Pattern Visualization */}
                      <div className="bg-slate-50 rounded-lg p-8">
                        <div className="flex items-center justify-center space-x-4">
                          {/* Mock pattern shapes */}
                          {[1, 2, 3].map((i) => (
                            <div key={i} className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                              {i}
                            </div>
                          ))}
                          <div className="w-16 h-16 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-slate-400 text-2xl">
                            ?
                          </div>
                        </div>
                      </div>

                      {/* Answer Options */}
                      <div className="grid grid-cols-2 gap-4">
                        {currentQuestionData.options.map((option, index) => (
                          <Button
                            key={option}
                            variant="outline"
                            className="h-16 text-lg font-medium hover:bg-blue-50 hover:border-blue-300"
                            onClick={handleNextQuestion}
                          >
                            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-teal-400 rounded mr-3 flex items-center justify-center text-white font-bold">
                              {option}
                            </div>
                            Option {option}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentQuestionData.type === 'logic' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold text-slate-800">
                        {currentQuestionData.question}
                      </h3>
                      
                      <div className="space-y-3">
                        {currentQuestionData.options.map((option, index) => (
                          <Button
                            key={option}
                            variant="outline"
                            className="w-full h-14 text-left justify-start text-lg hover:bg-blue-50 hover:border-blue-300"
                            onClick={handleNextQuestion}
                          >
                            <div className="w-8 h-8 bg-blue-500 text-white rounded-full mr-4 flex items-center justify-center font-bold">
                              {String.fromCharCode(65 + index)}
                            </div>
                            {option}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentQuestionData.type === 'numerical' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold text-slate-800">
                        {currentQuestionData.question}
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {currentQuestionData.options.map((option, index) => (
                          <Button
                            key={option}
                            variant="outline"
                            className="h-16 text-xl font-bold hover:bg-green-50 hover:border-green-300"
                            onClick={handleNextQuestion}
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assessment Info */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 space-y-4">
                <h4 className="font-semibold text-slate-800">Assessment Info</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Type:</span>
                    <span className="font-medium">{assessment.type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-medium">{assessment.duration} min</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Questions:</span>
                    <span className="font-medium">{totalQuestions}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 space-y-4">
                <h4 className="font-semibold text-slate-800">Actions</h4>
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    disabled
                  >
                    <Pause className="mr-2 h-4 w-4" />
                    Pause (Disabled)
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={handleNextQuestion}
                  >
                    <SkipForward className="mr-2 h-4 w-4" />
                    Skip Question
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Help & Support */}
            <Card className="border-0 shadow-lg bg-slate-50">
              <CardContent className="p-6 space-y-3">
                <h4 className="font-semibold text-slate-800">Need Help?</h4>
                <p className="text-sm text-slate-600">
                  Technical issues? Contact support immediately.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}