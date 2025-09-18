import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { User } from '../App';
import { 
  User as UserIcon, 
  Camera, 
  Bell, 
  Shield, 
  Globe, 
  Save,
  Eye,
  EyeOff,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  MapPin,
  Calendar
} from 'lucide-react';

interface ProfileSettingsProps {
  user: User;
}

export function ProfileSettings({ user }: ProfileSettingsProps) {
  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    bio: 'Passionate software developer with 5+ years of experience in web technologies.',
    linkedIn: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe'
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    smsAlerts: false,
    assessmentReminders: true,
    resultNotifications: true,
    marketingEmails: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'recruiters',
    shareResults: true,
    allowDataExport: true
  });

  const [preferences, setPreferences] = useState({
    language: 'en',
    timezone: 'EST',
    theme: 'light'
  });

  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [showSaveAlert, setShowSaveAlert] = useState(false);

  const handleSave = () => {
    // Mock save functionality
    setShowSaveAlert(true);
    setTimeout(() => setShowSaveAlert(false), 3000);
  };

  const handleAvatarUpload = () => {
    // Mock avatar upload
    console.log('Avatar upload triggered');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold" style={{ color: '#3F3F3F' }}>Profile Settings</h1>
        <p style={{ color: '#b14365' }}>Manage your account information and preferences</p>
      </div>

      {/* Save Alert */}
      {showSaveAlert && (
        <Alert style={{ borderColor: '#b14365', backgroundColor: '#fdf2f8' }}>
          <CheckCircle className="h-4 w-4" style={{ color: '#b14365' }} />
          <AlertDescription style={{ color: '#b14365' }}>
            Your settings have been saved successfully!
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#3F3F3F' }}>
                <UserIcon className="h-5 w-5" style={{ color: '#b14365' }} />
                <span>Basic Information</span>
              </CardTitle>
              <CardDescription style={{ color: '#b14365' }}>
                Update your personal information and contact details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Section */}
              <div className="flex items-center space-x-6">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-white text-lg" style={{ backgroundColor: '#743cbd' }}>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <h3 className="font-medium" style={{ color: '#3F3F3F' }}>Profile Photo</h3>
                  <p className="text-sm" style={{ color: '#b14365' }}>Upload a professional photo for your profile</p>
                  <Button variant="outline" size="sm" onClick={handleAvatarUpload} style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                    <Camera className="mr-2 h-4 w-4" />
                    Change Photo
                  </Button>
                </div>
              </div>

              <Separator style={{ backgroundColor: '#3F3F3F' }} />

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" style={{ color: '#3F3F3F' }}>Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" style={{ color: '#3F3F3F' }}>Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" style={{ color: '#3F3F3F' }}>Phone Number</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" style={{ color: '#3F3F3F' }}>Location</Label>
                  <Input
                    id="location"
                    value={profile.location}
                    onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio" style={{ color: '#3F3F3F' }}>Bio</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell us about yourself..."
                  style={{ borderColor: '#3F3F3F' }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="linkedin" style={{ color: '#3F3F3F' }}>LinkedIn Profile</Label>
                  <Input
                    id="linkedin"
                    value={profile.linkedIn}
                    onChange={(e) => setProfile(prev => ({ ...prev, linkedIn: e.target.value }))}
                    placeholder="https://linkedin.com/in/yourprofile"
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="github" style={{ color: '#3F3F3F' }}>GitHub Profile</Label>
                  <Input
                    id="github"
                    value={profile.github}
                    onChange={(e) => setProfile(prev => ({ ...prev, github: e.target.value }))}
                    placeholder="https://github.com/yourusername"
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#3F3F3F' }}>
                <Shield className="h-5 w-5" style={{ color: '#b14365' }} />
                <span>Security Settings</span>
              </CardTitle>
              <CardDescription style={{ color: '#b14365' }}>
                Manage your account security and password
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg" style={{ border: '1px solid #3F3F3F' }}>
                <div className="space-y-1">
                  <h4 className="font-medium" style={{ color: '#3F3F3F' }}>Password</h4>
                  <p className="text-sm" style={{ color: '#b14365' }}>Last changed 3 months ago</p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setShowPasswordChange(!showPasswordChange)}
                  style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}
                >
                  {showPasswordChange ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                  Change Password
                </Button>
              </div>

              {showPasswordChange && (
                <div className="space-y-4 p-4 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" style={{ color: '#3F3F3F' }}>Current Password</Label>
                    <Input id="currentPassword" type="password" style={{ borderColor: '#3F3F3F' }} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" style={{ color: '#3F3F3F' }}>New Password</Label>
                    <Input id="newPassword" type="password" style={{ borderColor: '#3F3F3F' }} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" style={{ color: '#3F3F3F' }}>Confirm New Password</Label>
                    <Input id="confirmPassword" type="password" style={{ borderColor: '#3F3F3F' }} />
                  </div>
                  <Button size="sm" style={{ backgroundColor: '#b14365', color: 'white' }}>Update Password</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#3F3F3F' }}>
                <Bell className="h-5 w-5" style={{ color: '#b14365' }} />
                <span>Notifications</span>
              </CardTitle>
              <CardDescription style={{ color: '#b14365' }}>
                Choose how you want to be notified about updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium" style={{ color: '#3F3F3F' }}>
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Label>
                    <p className="text-sm" style={{ color: '#b14365' }}>
                      {key === 'emailUpdates' && 'Receive updates about your assessments via email'}
                      {key === 'smsAlerts' && 'Get urgent notifications via SMS'}
                      {key === 'assessmentReminders' && 'Reminder emails for upcoming assessments'}
                      {key === 'resultNotifications' && 'Notifications when results are available'}
                      {key === 'marketingEmails' && 'Promotional emails and newsletters'}
                    </p>
                  </div>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, [key]: checked }))
                    }
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Summary */}
          <Card className="shadow-lg" style={{ backgroundColor: '#fdf2f8', borderColor: '#b14365' }}>
            <CardContent className="p-6 space-y-4">
              <div className="text-center">
                <Avatar className="h-16 w-16 mx-auto mb-3">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-white" style={{ backgroundColor: '#743cbd' }}>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold" style={{ color: '#3F3F3F' }}>{profile.name}</h3>
                <p className="text-sm" style={{ color: '#b14365' }}>{profile.email}</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm" style={{ color: '#3F3F3F' }}>
                  <MapPin className="h-4 w-4" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm" style={{ color: '#3F3F3F' }}>
                  <Calendar className="h-4 w-4" />
                  <span>Member since Jan 2024</span>
                </div>
                <div className="flex items-center space-x-2 text-sm" style={{ color: '#3F3F3F' }}>
                  <Clock className="h-4 w-4" />
                  <span>Last active today</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#3F3F3F' }}>
                <Globe className="h-5 w-5" style={{ color: '#b14365' }} />
                <span>Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label style={{ color: '#3F3F3F' }}>Language</Label>
                <Select value={preferences.language} onValueChange={(value) => 
                  setPreferences(prev => ({ ...prev, language: value }))
                }>
                  <SelectTrigger style={{ borderColor: '#3F3F3F' }}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label style={{ color: '#3F3F3F' }}>Timezone</Label>
                <Select value={preferences.timezone} onValueChange={(value) => 
                  setPreferences(prev => ({ ...prev, timezone: value }))
                }>
                  <SelectTrigger style={{ borderColor: '#3F3F3F' }}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EST">Eastern Time (EST)</SelectItem>
                    <SelectItem value="PST">Pacific Time (PST)</SelectItem>
                    <SelectItem value="CST">Central Time (CST)</SelectItem>
                    <SelectItem value="MST">Mountain Time (MST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label style={{ color: '#3F3F3F' }}>Theme</Label>
                <Select value={preferences.theme} onValueChange={(value) => 
                  setPreferences(prev => ({ ...prev, theme: value }))
                }>
                  <SelectTrigger style={{ borderColor: '#3F3F3F' }}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Account Status */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle style={{ color: '#3F3F3F' }}>Account Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: '#3F3F3F' }}>Email Verified</span>
                <Badge style={{ backgroundColor: '#b14365', color: 'white', border: 'none' }}>
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Verified
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: '#3F3F3F' }}>Phone Verified</span>
                <Badge variant="outline" style={{ borderColor: '#FD4C00', color: '#FD4C00' }}>
                  <Clock className="mr-1 h-3 w-3" />
                  Pending
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: '#3F3F3F' }}>Profile Complete</span>
                <Badge style={{ backgroundColor: '#743cbd', color: 'white', border: 'none' }}>85%</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-center">
        <Button 
          onClick={handleSave}
          className="px-8 py-3 font-semibold shadow-lg"
          style={{ backgroundColor: '#b14365', color: 'white' }}
        >
          <Save className="mr-2 h-4 w-4" />
          Save All Changes
        </Button>
      </div>
    </div>
  );
}