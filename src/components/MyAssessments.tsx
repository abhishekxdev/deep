import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Assessment } from '../App';
import { 
  Clock, 
  Play, 
  CheckCircle, 
  RotateCcw, 
  Search,
  Filter,
  Calendar,
  FileText,
  Award,
  Eye
} from 'lucide-react';
import { useState } from 'react';

interface MyAssessmentsProps {
  assessments: Assessment[];
  onStartAssessment: (assessment: Assessment) => void;
}

export function MyAssessments({ assessments, onStartAssessment }: MyAssessmentsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredAssessments = assessments.filter(assessment => {
    const matchesSearch = assessment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         assessment.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || assessment.status === statusFilter;
    const matchesType = typeFilter === 'all' || assessment.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: Assessment['status']) => {
    switch (status) {
      case 'not-started':
        return <Badge style={{ backgroundColor: '#743cbd', color: 'white', border: 'none' }}>Not Started</Badge>;
      case 'in-progress':
        return <Badge style={{ backgroundColor: '#FD4C00', color: 'white', border: 'none' }}>In Progress</Badge>;
      case 'completed':
        return <Badge style={{ backgroundColor: '#b14365', color: 'white', border: 'none' }}>Completed</Badge>;
    }
  };

  const getActionButton = (assessment: Assessment) => {
    switch (assessment.status) {
      case 'not-started':
        return (
          <Button 
            onClick={() => onStartAssessment(assessment)}
            style={{ backgroundColor: '#b14365', color: 'white' }}
          >
            <Play className="mr-2 h-4 w-4" />
            Start
          </Button>
        );
      case 'in-progress':
        return (
          <Button 
            onClick={() => onStartAssessment(assessment)}
            variant="outline"
            style={{ borderColor: '#FD4C00', color: '#FD4C00' }}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Continue
          </Button>
        );
      case 'completed':
        return (
          <Button 
            variant="outline"
            style={{ borderColor: '#b14365', color: '#b14365' }}
          >
            <Eye className="mr-2 h-4 w-4" />
            View Results
          </Button>
        );
    }
  };

  const assessmentTypes = [...new Set(assessments.map(a => a.type))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: '#3F3F3F' }}>My Assessments</h1>
          <p className="mt-2" style={{ color: '#b14365' }}>Manage and track all your assigned assessments</p>
        </div>
        <Badge variant="outline" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
          {filteredAssessments.length} of {assessments.length} assessments
        </Badge>
      </div>

      {/* Filters */}
      <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4" style={{ color: '#b14365' }} />
              <Input
                placeholder="Search assessments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                style={{ borderColor: '#3F3F3F' }}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]" style={{ borderColor: '#3F3F3F' }}>
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="not-started">Not Started</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]" style={{ borderColor: '#3F3F3F' }}>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {assessmentTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Assessment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: '#743cbd' }}>
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold" style={{ color: '#3F3F3F' }}>{assessments.length}</div>
                <div className="text-sm" style={{ color: '#b14365' }}>Total</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: '#743cbd' }}>
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold" style={{ color: '#3F3F3F' }}>
                  {assessments.filter(a => a.status === 'not-started').length}
                </div>
                <div className="text-sm" style={{ color: '#b14365' }}>Pending</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: '#FD4C00' }}>
                <RotateCcw className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold" style={{ color: '#3F3F3F' }}>
                  {assessments.filter(a => a.status === 'in-progress').length}
                </div>
                <div className="text-sm" style={{ color: '#b14365' }}>In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: '#b14365' }}>
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold" style={{ color: '#3F3F3F' }}>
                  {assessments.filter(a => a.status === 'completed').length}
                </div>
                <div className="text-sm" style={{ color: '#b14365' }}>Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assessment List */}
      <div className="space-y-4">
        {filteredAssessments.length === 0 ? (
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardContent className="p-12 text-center">
              <FileText className="mx-auto h-12 w-12 mb-4" style={{ color: '#b14365' }} />
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#3F3F3F' }}>No assessments found</h3>
              <p style={{ color: '#b14365' }}>Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        ) : (
          filteredAssessments.map((assessment) => (
            <Card key={assessment.id} className="shadow-lg hover:shadow-xl transition-all duration-300" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <CardTitle className="text-xl" style={{ color: '#3F3F3F' }}>{assessment.title}</CardTitle>
                      {getStatusBadge(assessment.status)}
                    </div>
                    <CardDescription style={{ color: '#b14365' }}>
                      {assessment.description}
                    </CardDescription>
                  </div>
                  {getActionButton(assessment)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: '#3F3F3F' }}>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{assessment.duration} minutes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span>{assessment.type} Assessment</span>
                  </div>
                  {assessment.completedAt && (
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Completed {new Date(assessment.completedAt).toLocaleDateString()}</span>
                    </div>
                  )}
                  {assessment.score && (
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4" style={{ color: '#b14365' }} />
                      <span className="font-medium" style={{ color: '#b14365' }}>Score: {assessment.score}%</span>
                    </div>
                  )}
                </div>
                
                {assessment.status === 'not-started' && (
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#fdf2f8', borderColor: '#b14365', border: '1px solid' }}>
                    <p className="text-sm" style={{ color: '#b14365' }}>
                      <strong>Ready to start!</strong> This assessment will take approximately {assessment.duration} minutes to complete.
                      Make sure you have a stable internet connection and uninterrupted time.
                    </p>
                  </div>
                )}
                
                {assessment.status === 'in-progress' && (
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#fff7ed', borderColor: '#FD4C00', border: '1px solid' }}>
                    <p className="text-sm" style={{ color: '#FD4C00' }}>
                      <strong>Assessment in progress.</strong> Continue where you left off. Your progress has been saved.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}