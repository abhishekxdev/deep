import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  MapPin, 
  Clock, 
  Building, 
  DollarSign, 
  Users, 
  Filter,
  Star,
  Bookmark,
  ExternalLink
} from 'lucide-react';

interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: string;
  postedDate: string;
  description: string;
  requirements: string[];
  isBookmarked: boolean;
  isFeatured: boolean;
}

export function JobPostings() {
  // Mock job postings data
  const jobPostings: JobPosting[] = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120,000 - $150,000',
      postedDate: '2 days ago',
      description: 'We are looking for a talented Senior Frontend Developer to join our growing team. You will be responsible for building user-facing features and ensuring the best user experience.',
      requirements: ['React', 'TypeScript', 'Next.js', '5+ years experience'],
      isBookmarked: false,
      isFeatured: true
    },
    {
      id: '2',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Remote',
      salary: '$90,000 - $130,000',
      postedDate: '1 week ago',
      description: 'Join our fast-growing startup as a Full Stack Engineer. Work on exciting projects and have a direct impact on our product development.',
      requirements: ['Node.js', 'React', 'PostgreSQL', 'AWS', '3+ years experience'],
      isBookmarked: true,
      isFeatured: false
    },
    {
      id: '3',
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$80,000 - $110,000',
      postedDate: '3 days ago',
      description: 'We are seeking a creative UI/UX Designer to help us create beautiful and intuitive user experiences for our digital products.',
      requirements: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping', '2+ years experience'],
      isBookmarked: false,
      isFeatured: false
    },
    {
      id: '4',
      title: 'DevOps Engineer',
      company: 'CloudTech Solutions',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$110,000 - $140,000',
      postedDate: '5 days ago',
      description: 'Looking for a DevOps Engineer to help us scale our infrastructure and improve our deployment processes.',
      requirements: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD', '4+ years experience'],
      isBookmarked: false,
      isFeatured: true
    },
    {
      id: '5',
      title: 'Product Manager',
      company: 'InnovateLabs',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$130,000 - $160,000',
      postedDate: '1 week ago',
      description: 'We need an experienced Product Manager to lead our product strategy and work closely with engineering and design teams.',
      requirements: ['Product Strategy', 'Agile', 'Analytics', 'Stakeholder Management', '5+ years experience'],
      isBookmarked: true,
      isFeatured: false
    },
    {
      id: '6',
      title: 'Data Scientist',
      company: 'DataInsights Co.',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$100,000 - $135,000',
      postedDate: '4 days ago',
      description: 'Join our data science team to build machine learning models and extract insights from large datasets.',
      requirements: ['Python', 'Machine Learning', 'SQL', 'Statistics', '3+ years experience'],
      isBookmarked: false,
      isFeatured: false
    }
  ];

  const getTypeBadge = (type: JobPosting['type']) => {
    const colors = {
      'Full-time': { backgroundColor: '#b14365', color: 'white', border: 'none' },
      'Part-time': { backgroundColor: '#743cbd', color: 'white', border: 'none' },
      'Contract': { backgroundColor: '#FD4C00', color: 'white', border: 'none' },
      'Remote': { backgroundColor: '#3F3F3F', color: 'white', border: 'none' }
    };
    return (
      <Badge style={colors[type]}>
        {type}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#3F3F3F' }}>Job Postings</h1>
          <p style={{ color: '#b14365' }}>Find your next career opportunity</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <Card className="shadow-sm" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: '#b14365' }} />
              <Input
                placeholder="Search jobs, companies, or keywords..."
                className="pl-10"
                style={{ borderColor: '#3F3F3F' }}
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40" style={{ borderColor: '#3F3F3F' }}>
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="full-time">Full-time</SelectItem>
                <SelectItem value="part-time">Part-time</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="remote">Remote</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-40" style={{ borderColor: '#3F3F3F' }}>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="remote">Remote</SelectItem>
                <SelectItem value="san-francisco">San Francisco</SelectItem>
                <SelectItem value="new-york">New York</SelectItem>
                <SelectItem value="austin">Austin</SelectItem>
                <SelectItem value="seattle">Seattle</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Job Postings Grid */}
      <div className="grid gap-6">
        {jobPostings.map((job) => (
          <Card key={job.id} className={`shadow-sm hover:shadow-md transition-shadow ${job.isFeatured ? 'ring-2' : ''}`} style={{ 
            backgroundColor: '#FFFFFF', 
            borderColor: '#3F3F3F',
            ...(job.isFeatured && { ringColor: '#b14365' })
          }}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg font-semibold" style={{ color: '#3F3F3F' }}>{job.title}</CardTitle>
                    {job.isFeatured && (
                      <Badge style={{ backgroundColor: '#b14365', color: 'white', border: 'none' }}>
                        <Star className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm" style={{ color: '#b14365' }}>
                    <div className="flex items-center space-x-1">
                      <Building className="h-4 w-4" />
                      <span>{job.company}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{job.postedDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Bookmark className={`h-4 w-4 ${job.isBookmarked ? 'fill-current' : ''}`} style={{ color: job.isBookmarked ? '#b14365' : '#3F3F3F' }} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4" style={{ color: '#3F3F3F' }} />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getTypeBadge(job.type)}
                  <div className="flex items-center space-x-1 text-sm" style={{ color: '#3F3F3F' }}>
                    <DollarSign className="h-4 w-4" />
                    <span>{job.salary}</span>
                  </div>
                </div>
              </div>
              
              <CardDescription style={{ color: '#3F3F3F' }}>
                {job.description}
              </CardDescription>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium" style={{ color: '#3F3F3F' }}>Requirements:</h4>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req, index) => (
                    <Badge key={index} variant="outline" className="text-xs" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                      {req}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-1 text-sm" style={{ color: '#b14365' }}>
                  <Users className="h-4 w-4" />
                  <span>25 applicants</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                    Save Job
                  </Button>
                  <Button size="sm" style={{ backgroundColor: '#b14365', color: 'white' }}>
                    Apply Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center">
        <Button variant="outline" className="px-8" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
          Load More Jobs
        </Button>
      </div>
    </div>
  );
}
