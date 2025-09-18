import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Assessment } from '../App';
import { 
  Clock, 
  Play, 
  CheckCircle, 
  RotateCcw, 
  TrendingUp, 
  Award, 
  Users, 
  User, 
  Briefcase, 
  DollarSign,
  MoreVertical,
  Calendar
} from 'lucide-react';

interface DashboardHomeProps {
  assessments: Assessment[];
  onStartAssessment: (assessment: Assessment) => void;
}

export function DashboardHome({ assessments, onStartAssessment }: DashboardHomeProps) {
  const completedCount = assessments.filter(a => a.status === 'completed').length;
  const inProgressCount = assessments.filter(a => a.status === 'in-progress').length;
  const pendingCount = assessments.filter(a => a.status === 'not-started').length;
  const totalAssessments = assessments.length;

  // Mock data for charts and tables
  const mockAssessments = [
    { name: 'Cognitive Assessment', type: 'Cognitive', status: 'Completed', score: 85, date: '2024-01-15' },
    { name: 'Personality Test', type: 'Personality', status: 'In Progress', score: null, date: '2024-01-20' },
    { name: 'Technical Skills', type: 'Technical', status: 'Pending', score: null, date: '2024-01-25' },
    { name: 'Communication', type: 'Soft Skills', status: 'Completed', score: 92, date: '2024-01-10' },
    { name: 'Leadership', type: 'Management', status: 'Pending', score: null, date: '2024-01-30' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge style={{ backgroundColor: '#b14365', color: 'white', border: 'none' }}>Completed</Badge>;
      case 'In Progress':
        return <Badge style={{ backgroundColor: '#FD4C00', color: 'white', border: 'none' }}>In Progress</Badge>;
      case 'Pending':
        return <Badge style={{ backgroundColor: '#743cbd', color: 'white', border: 'none' }}>Pending</Badge>;
      default:
        return <Badge variant="outline" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#743cbd' }}>
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>{totalAssessments}</div>
                <div className="text-sm" style={{ color: '#b14365' }}>Total Assessments</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#b14365' }}>
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>{completedCount}</div>
                <div className="text-sm" style={{ color: '#b14365' }}>Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#FD4C00' }}>
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>{inProgressCount}</div>
                <div className="text-sm" style={{ color: '#b14365' }}>In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#743cbd' }}>
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>{Math.round((completedCount / totalAssessments) * 100)}%</div>
                <div className="text-sm" style={{ color: '#b14365' }}>Completion Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assessment Progress Chart */}
        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold" style={{ color: '#3F3F3F' }}>Assessment Progress</CardTitle>
              <Select defaultValue="all">
                <SelectTrigger className="w-32 h-8" style={{ borderColor: '#3F3F3F' }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="cognitive">Cognitive</SelectItem>
                  <SelectItem value="personality">Personality</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {/* Simple Progress Visualization */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: '#3F3F3F' }}>Completed</span>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{completedCount}</span>
              </div>
              <div className="w-full rounded-full h-2" style={{ backgroundColor: '#3F3F3F' }}>
                <div 
                  className="h-2 rounded-full transition-all duration-300" 
                  style={{ 
                    width: `${(completedCount / totalAssessments) * 100}%`,
                    backgroundColor: '#b14365'
                  }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: '#3F3F3F' }}>In Progress</span>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{inProgressCount}</span>
              </div>
              <div className="w-full rounded-full h-2" style={{ backgroundColor: '#3F3F3F' }}>
                <div 
                  className="h-2 rounded-full transition-all duration-300" 
                  style={{ 
                    width: `${(inProgressCount / totalAssessments) * 100}%`,
                    backgroundColor: '#FD4C00'
                  }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: '#3F3F3F' }}>Pending</span>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{pendingCount}</span>
              </div>
              <div className="w-full rounded-full h-2" style={{ backgroundColor: '#3F3F3F' }}>
                <div 
                  className="h-2 rounded-full transition-all duration-300" 
                  style={{ 
                    width: `${(pendingCount / totalAssessments) * 100}%`,
                    backgroundColor: '#743cbd'
                  }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Assessments Table */}
        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold" style={{ color: '#3F3F3F' }}>Recent Assessments</CardTitle>
              <Button variant="ghost" size="sm" style={{ color: '#3F3F3F' }}>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead style={{ color: '#3F3F3F' }}>Assessment</TableHead>
                  <TableHead style={{ color: '#3F3F3F' }}>Type</TableHead>
                  <TableHead style={{ color: '#3F3F3F' }}>Status</TableHead>
                  <TableHead style={{ color: '#3F3F3F' }}>Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAssessments.slice(0, 4).map((assessment, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium" style={{ color: '#3F3F3F' }}>{assessment.name}</TableCell>
                    <TableCell style={{ color: '#b14365' }}>{assessment.type}</TableCell>
                    <TableCell>{getStatusBadge(assessment.status)}</TableCell>
                    <TableCell style={{ color: '#3F3F3F' }}>
                      {assessment.score ? `${assessment.score}%` : '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assessment Timeline */}
        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold" style={{ color: '#3F3F3F' }}>Assessment Timeline</CardTitle>
              <Select defaultValue="week">
                <SelectTrigger className="w-24 h-8" style={{ borderColor: '#3F3F3F' }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This week</SelectItem>
                  <SelectItem value="month">This month</SelectItem>
                  <SelectItem value="year">This year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#b14365' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Completed</span>
                </div>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{completedCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FD4C00' }}></div>
                  <span style={{ color: '#3F3F3F' }}>In Progress</span>
                </div>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{inProgressCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#743cbd' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Pending</span>
                </div>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{pendingCount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Overview */}
        <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold" style={{ color: '#3F3F3F' }}>Performance Overview</CardTitle>
              <Select defaultValue="month">
                <SelectTrigger className="w-32 h-8" style={{ borderColor: '#3F3F3F' }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This week</SelectItem>
                  <SelectItem value="month">This month</SelectItem>
                  <SelectItem value="year">This year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#b14365' }}></div>
                  <span style={{ color: '#3F3F3F' }}>High Performance</span>
                </div>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{completedCount > 0 ? Math.round((completedCount / totalAssessments) * 100) : 0}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FD4C00' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Average Performance</span>
                </div>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{inProgressCount > 0 ? Math.round((inProgressCount / totalAssessments) * 100) : 0}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#743cbd' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Needs Improvement</span>
                </div>
                <span className="font-medium" style={{ color: '#3F3F3F' }}>{pendingCount > 0 ? Math.round((pendingCount / totalAssessments) * 100) : 0}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}