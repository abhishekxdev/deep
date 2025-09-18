import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    // Mock login delay
    setTimeout(() => {
      if (email.includes('@')) {
        onLogin(email, password);
      } else {
        setError('Please enter a valid email address');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#FD4C00' }}>
            <User className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold" style={{ color: '#3F3F3F' }}>
            BehaveMe
          </h1>
          <p style={{ color: '#b14365' }}>Sign in to your candidate portal</p>
        </div>

        <Card className="shadow-2xl border-0" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-semibold" style={{ color: '#3F3F3F' }}>Welcome back</CardTitle>
            <CardDescription style={{ color: '#b14365' }}>
              Enter your credentials to access your assessments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive" style={{ borderColor: '#b14365', backgroundColor: '#fdf2f8' }}>
                <AlertCircle className="h-4 w-4" style={{ color: '#b14365' }} />
                <AlertDescription style={{ color: '#b14365' }}>{error}</AlertDescription>
              </Alert>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium" style={{ color: '#3F3F3F' }}>
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4" style={{ color: '#b14365' }} />
                  <Input
                    id="email"
                    type="email"
                    placeholder="candidate@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12"
                    style={{ borderColor: '#3F3F3F' }}
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium" style={{ color: '#3F3F3F' }}>
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: '#b14365' }} />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-12"
                    style={{ borderColor: '#3F3F3F' }}
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 font-semibold rounded-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                style={{ backgroundColor: '#b14365', color: 'white' }}
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" style={{ backgroundColor: '#3F3F3F' }} />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-2" style={{ backgroundColor: '#FFFFFF', color: '#b14365' }}>Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="h-11"
                style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}
                onClick={() => setError('OAuth login coming soon')}
              >
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              
              <Button 
                variant="outline" 
                className="h-11"
                style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}
                onClick={() => setError('OAuth login coming soon')}
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#743cbd' }}>
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
                Twitter
              </Button>
            </div>

            <p className="text-center text-sm" style={{ color: '#3F3F3F' }}>
              Don't have an account?{' '}
              <Button variant="link" className="p-0 h-auto" style={{ color: '#b14365' }}>
                Contact your recruiter
              </Button>
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-xs" style={{ color: '#b14365' }}>
          By signing in, you agree to our{' '}
          <Button variant="link" className="p-0 h-auto text-xs" style={{ color: '#3F3F3F' }}>
            Terms of Service
          </Button>{' '}
          and{' '}
          <Button variant="link" className="p-0 h-auto text-xs" style={{ color: '#3F3F3F' }}>
            Privacy Policy
          </Button>
        </p>
      </div>
    </div>
  );
}