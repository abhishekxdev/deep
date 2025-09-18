import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { User } from '../App';
import { 
  LayoutDashboard, 
  FileText, 
  CheckCircle, 
  HelpCircle, 
  User as UserIcon,
  Settings,
  LogOut,
  ChevronDown,
  GraduationCap,
  Briefcase
} from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  user: User;
  currentPage: string;
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export function DashboardLayout({ children, user, currentPage, onNavigate, onLogout }: DashboardLayoutProps) {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, active: currentPage === 'dashboard' },
    { id: 'my-assessments', label: 'My Assessments', icon: FileText, active: currentPage === 'my-assessments' },
    { id: 'jobs', label: 'Job Postings', icon: Briefcase, active: currentPage === 'jobs' },
    { id: 'completed-results', label: 'Results', icon: CheckCircle, active: currentPage === 'completed-results' },
    { id: 'support', label: 'Support', icon: HelpCircle, active: currentPage === 'support' },
    { id: 'profile', label: 'Settings', icon: Settings, active: currentPage === 'profile' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="flex">
        {/* Dark Sidebar */}
        <aside className="w-64 min-h-screen" style={{ backgroundColor: '#3F3F3F' }}>
          {/* Logo */}
          <div className="flex items-center space-x-3 p-6 border-b" style={{ borderColor: '#b14365' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FD4C00' }}>
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">
              BehaveMe
            </h1>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={`w-full justify-start h-11 px-3 font-medium transition-all duration-200 ${
                    item.active 
                      ? "text-[#3F3F3F] hover:bg-white"
                      : "text-gray-300 hover:text-white hover:bg-[#743cbd]"
                  }`}
                  style={{
                    backgroundColor: item.active ? '#FFFFFF' : 'transparent'
                  }}
                  onClick={() => onNavigate(item.id)}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
            
            {/* Logout */}
            <Button
              variant="ghost"
              className="w-full justify-start h-11 px-3 font-medium text-gray-300 hover:text-white mt-4 hover:bg-[#743cbd]"
              onClick={onLogout}
            >
              <LogOut className="mr-3 h-4 w-4" />
              Log out
            </Button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          {/* Top Header Bar */}
          <header className="px-6 py-4" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #3F3F3F' }}>
            <div className="flex items-center justify-between">
              {/* Page Title */}
              <h1 className="text-2xl font-bold capitalize" style={{ color: '#3F3F3F' }}>
                {currentPage.replace('-', ' ')}
              </h1>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-white text-sm" style={{ backgroundColor: '#743cbd' }}>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="text-sm">
                  <div className="font-medium" style={{ color: '#3F3F3F' }}>{user.name}</div>
                  <div style={{ color: '#b14365' }}>Candidate</div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="p-6" style={{ backgroundColor: '#FFFFFF' }}>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}