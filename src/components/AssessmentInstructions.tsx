import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Assessment } from '../App';
import { 
  Clock, 
  Shield, 
  Monitor, 
  AlertTriangle, 
  CheckCircle, 
  ArrowLeft,
  Play,
  FileText,
  Camera,
  Mic
} from 'lucide-react';

interface AssessmentInstructionsProps {
  assessment: Assessment;
  onBegin: () => void;
  onBack: () => void;
}

export function AssessmentInstructions({ assessment, onBegin, onBack }: AssessmentInstructionsProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToMonitoring, setAgreedToMonitoring] = useState(false);

  const canBegin = agreedToTerms && agreedToMonitoring;

  const instructions = [
    {
      icon: Clock,
      title: 'Time Management',
      description: `You have ${assessment.duration} minutes to complete this assessment. The timer will start once you begin.`,
      color: '#b14365'
    },
    {
      icon: Monitor,
      title: 'Full Screen Mode',
      description: 'The assessment must be completed in full screen mode. Do not switch tabs or applications.',
      color: '#FD4C00'
    },
    {
      icon: Camera,
      title: 'Camera Monitoring',
      description: 'Your camera will be used to monitor the assessment session for security purposes.',
      color: '#743cbd'
    },
    {
      icon: Mic,
      title: 'Audio Detection',
      description: 'Any unusual audio activity may be flagged for review. Please ensure a quiet environment.',
      color: '#b14365'
    }
  ];

  const guidelines = [
    'Ensure you have a stable internet connection',
    'Close all other applications and browser tabs',
    'Find a quiet, well-lit environment',
    'Have a backup device ready in case of technical issues',
    'Do not use any external resources or assistance',
    'Contact support immediately if you encounter technical problems'
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="flex items-center space-x-2"
          style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Button>
        <div>
          <h1 className="text-3xl font-bold" style={{ color: '#3F3F3F' }}>Assessment Instructions</h1>
          <p className="mt-1" style={{ color: '#b14365' }}>Please read carefully before starting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Instructions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Assessment Overview */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: '#b14365' }}>
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl" style={{ color: '#3F3F3F' }}>{assessment.title}</CardTitle>
                  <CardDescription style={{ color: '#b14365' }}>
                    {assessment.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#fdf2f8' }}>
                  <div className="text-2xl font-bold" style={{ color: '#b14365' }}>{assessment.duration}</div>
                  <div className="text-sm" style={{ color: '#3F3F3F' }}>Minutes</div>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#f3e8ff' }}>
                  <div className="text-2xl font-bold" style={{ color: '#743cbd' }}>{assessment.type}</div>
                  <div className="text-sm" style={{ color: '#3F3F3F' }}>Assessment Type</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Instructions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {instructions.map((instruction, index) => {
              const Icon = instruction.icon;
              return (
                <Card key={index} className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: '#f3f4f6' }}>
                        <Icon className="h-5 w-5" style={{ color: instruction.color }} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold" style={{ color: '#3F3F3F' }}>{instruction.title}</h4>
                        <p className="text-sm" style={{ color: '#b14365' }}>{instruction.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Guidelines */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" style={{ color: '#b14365' }} />
                <span style={{ color: '#3F3F3F' }}>Assessment Guidelines</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {guidelines.map((guideline, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#b14365' }}></div>
                    <span className="text-sm" style={{ color: '#3F3F3F' }}>{guideline}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Consent Panel */}
        <div className="space-y-6">
          <Card className="shadow-lg" style={{ backgroundColor: '#fff7ed', borderColor: '#FD4C00' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#FD4C00' }}>
                <Shield className="h-5 w-5" />
                <span>Security & Monitoring</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert style={{ borderColor: '#FD4C00', backgroundColor: '#fff7ed' }}>
                <AlertTriangle className="h-4 w-4" style={{ color: '#FD4C00' }} />
                <AlertDescription style={{ color: '#FD4C00' }}>
                  This assessment is monitored for security and integrity purposes.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox 
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  />
                  <label 
                    htmlFor="terms" 
                    className="text-sm leading-relaxed cursor-pointer"
                    style={{ color: '#3F3F3F' }}
                  >
                    I have read and understood the assessment instructions and guidelines. I agree to complete the assessment honestly and without external assistance.
                  </label>
                </div>

                <Separator style={{ backgroundColor: '#3F3F3F' }} />

                <div className="flex items-start space-x-3">
                  <Checkbox 
                    id="monitoring"
                    checked={agreedToMonitoring}
                    onCheckedChange={(checked) => setAgreedToMonitoring(checked as boolean)}
                  />
                  <label 
                    htmlFor="monitoring" 
                    className="text-sm leading-relaxed cursor-pointer"
                    style={{ color: '#3F3F3F' }}
                  >
                    I consent to video and audio monitoring during the assessment session for security and integrity verification purposes.
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardContent className="p-6 space-y-4">
              <div className="text-center">
                <h3 className="font-semibold mb-2" style={{ color: '#3F3F3F' }}>Ready to begin?</h3>
                <p className="text-sm mb-4" style={{ color: '#b14365' }}>
                  Once you start, the timer will begin and you cannot pause the assessment.
                </p>
              </div>
              
              <Button 
                onClick={onBegin}
                disabled={!canBegin}
                className="w-full h-12 font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#b14365', color: 'white' }}
              >
                <Play className="mr-2 h-5 w-5" />
                Begin Assessment
              </Button>

              {!canBegin && (
                <p className="text-xs text-center" style={{ color: '#b14365' }}>
                  Please accept both consent requirements to continue
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg" style={{ backgroundColor: '#f9fafb', borderColor: '#3F3F3F' }}>
            <CardContent className="p-4">
              <h4 className="font-medium mb-2" style={{ color: '#3F3F3F' }}>Need Help?</h4>
              <p className="text-sm mb-3" style={{ color: '#b14365' }}>
                If you experience any technical issues, contact support immediately.
              </p>
              <Button variant="outline" size="sm" className="w-full" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}