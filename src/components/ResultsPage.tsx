import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Assessment } from '../App';
import { 
  CheckCircle, 
  Download, 
  Share2, 
  Trophy,
  Clock,
  Target,
  TrendingUp,
  Star,
  ArrowRight,
  FileText,
  Mail
} from 'lucide-react';

interface ResultsPageProps {
  assessment: Assessment;
  score: number;
  onBackToDashboard: () => void;
}

export function ResultsPage({ assessment, score, onBackToDashboard }: ResultsPageProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#b14365';
    if (score >= 60) return '#FD4C00';
    return '#3F3F3F';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { label: 'Excellent', color: '#b14365' };
    if (score >= 80) return { label: 'Good', color: '#b14365' };
    if (score >= 70) return { label: 'Average', color: '#FD4C00' };
    if (score >= 60) return { label: 'Below Average', color: '#743cbd' };
    return { label: 'Needs Improvement', color: '#3F3F3F' };
  };

  const scoreBadge = getScoreBadge(score);

  const skillBreakdown = [
    { skill: 'Problem Solving', score: score + Math.floor(Math.random() * 10) - 5 },
    { skill: 'Logical Reasoning', score: score + Math.floor(Math.random() * 10) - 5 },
    { skill: 'Pattern Recognition', score: score + Math.floor(Math.random() * 10) - 5 },
    { skill: 'Numerical Ability', score: score + Math.floor(Math.random() * 10) - 5 },
  ].map(skill => ({ ...skill, score: Math.max(0, Math.min(100, skill.score)) }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="mx-auto w-20 h-20 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: '#b14365' }}>
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold" style={{ color: '#3F3F3F' }}>Assessment Complete!</h1>
          <p className="text-lg" style={{ color: '#b14365' }}>
            Congratulations on completing the {assessment.title}
          </p>
        </div>
      </div>

      {/* Main Results Card */}
      <Card className="shadow-2xl" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl" style={{ color: '#3F3F3F' }}>Your Results</CardTitle>
          <CardDescription style={{ color: '#b14365' }}>Here's how you performed on this assessment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Score Display */}
          <div className="text-center space-y-4">
            <div className="relative inline-block">
              <div className="w-32 h-32 mx-auto relative">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="transparent"
                    stroke="rgb(226, 232, 240)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="transparent"
                    stroke="url(#scoreGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${(score / 100) * 283} 283`}
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#b14365" />
                      <stop offset="100%" stopColor="#743cbd" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold" style={{ color: getScoreColor(score) }}>
                      {score}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Badge style={{ backgroundColor: scoreBadge.color, color: 'white', border: 'none' }}>{scoreBadge.label}</Badge>
              <p style={{ color: '#3F3F3F' }}>
                You scored higher than {Math.floor(score * 0.8)}% of candidates
              </p>
            </div>
          </div>

          <Separator style={{ backgroundColor: '#3F3F3F' }} />

          {/* Skill Breakdown */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold flex items-center" style={{ color: '#3F3F3F' }}>
              <Target className="mr-2 h-5 w-5" style={{ color: '#b14365' }} />
              Skill Breakdown
            </h3>
            <div className="grid gap-4">
              {skillBreakdown.map((skill) => (
                <div key={skill.skill} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium" style={{ color: '#3F3F3F' }}>{skill.skill}</span>
                    <span className="text-sm font-semibold" style={{ color: '#b14365' }}>{skill.score}%</span>
                  </div>
                  <Progress value={skill.score} className="h-3" style={{ backgroundColor: '#f3f4f6' }} />
                </div>
              ))}
            </div>
          </div>

          <Separator style={{ backgroundColor: '#3F3F3F' }} />

          {/* Performance Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#fdf2f8' }}>
              <Clock className="mx-auto h-8 w-8 mb-2" style={{ color: '#b14365' }} />
              <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>{assessment.duration}</div>
              <div className="text-sm" style={{ color: '#b14365' }}>Minutes Used</div>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#f3e8ff' }}>
              <Trophy className="mx-auto h-8 w-8 mb-2" style={{ color: '#743cbd' }} />
              <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>25/25</div>
              <div className="text-sm" style={{ color: '#b14365' }}>Questions Completed</div>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#fff7ed' }}>
              <Star className="mx-auto h-8 w-8 mb-2" style={{ color: '#FD4C00' }} />
              <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>{Math.floor(score/10)}/10</div>
              <div className="text-sm" style={{ color: '#b14365' }}>Overall Rating</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions and Next Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Download Results */}
        <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg" style={{ color: '#3F3F3F' }}>
              <Download className="mr-2 h-5 w-5" style={{ color: '#b14365' }} />
              Get Your Results
            </CardTitle>
            <CardDescription style={{ color: '#b14365' }}>
              Download or share your assessment results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full" variant="outline" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
              <FileText className="mr-2 h-4 w-4" />
              Download PDF Report
            </Button>
            <Button className="w-full" variant="outline" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
              <Mail className="mr-2 h-4 w-4" />
              Email Results
            </Button>
            <Button className="w-full" variant="outline" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
              <Share2 className="mr-2 h-4 w-4" />
              Share with Recruiter
            </Button>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="shadow-lg" style={{ backgroundColor: '#fdf2f8', borderColor: '#b14365' }}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg" style={{ color: '#b14365' }}>
              <TrendingUp className="mr-2 h-5 w-5" />
              What's Next?
            </CardTitle>
            <CardDescription style={{ color: '#b14365' }}>
              Continue your assessment journey
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <p className="text-sm" style={{ color: '#3F3F3F' }}>
                Great job! Your results have been submitted to the hiring team.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm" style={{ color: '#3F3F3F' }}>
                  <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#b14365' }}></div>
                  Results shared with recruiter
                </div>
                <div className="flex items-center text-sm" style={{ color: '#3F3F3F' }}>
                  <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#b14365' }}></div>
                  Expect feedback within 5-7 business days
                </div>
                <div className="flex items-center text-sm" style={{ color: '#3F3F3F' }}>
                  <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: '#b14365' }}></div>
                  Additional assessments may be assigned
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          onClick={onBackToDashboard}
          className="px-8 py-3 font-semibold shadow-lg"
          style={{ backgroundColor: '#b14365', color: 'white' }}
        >
          Back to Dashboard
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      {/* Feedback Section */}
      <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
        <CardContent className="p-6 text-center space-y-4">
          <h3 className="text-lg font-semibold" style={{ color: '#3F3F3F' }}>How was your experience?</h3>
          <p style={{ color: '#b14365' }}>Your feedback helps us improve our assessments</p>
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <Button 
                key={rating}
                variant="outline" 
                size="sm"
                className="w-10 h-10 p-0"
                style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}
              >
                <Star className="h-4 w-4" />
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}