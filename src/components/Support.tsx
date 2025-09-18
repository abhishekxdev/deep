import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  HelpCircle, 
  MessageCircle, 
  Phone, 
  Mail, 
  Search,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText,
  Video,
  Headphones,
  Send
} from 'lucide-react';

export function Support() {
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const faqItems = [
    {
      id: 'technical-issues',
      question: 'What should I do if I experience technical issues during an assessment?',
      answer: 'If you encounter technical problems during an assessment, contact our support team immediately. Do not refresh the page or close the browser. Use the "Contact Support" button or call our emergency hotline at +1-800-SUPPORT. Our team will help you resume the assessment from where you left off.'
    },
    {
      id: 'browser-requirements',
      question: 'What browser requirements do I need for assessments?',
      answer: 'We recommend using the latest version of Chrome, Firefox, Safari, or Edge. Ensure JavaScript is enabled, cookies are allowed, and pop-up blockers are disabled. For optimal performance, close other browser tabs and applications during the assessment.'
    },
    {
      id: 'time-limits',
      question: 'Can I pause or take breaks during an assessment?',
      answer: 'Most assessments must be completed in one continuous session and cannot be paused. However, some longer assessments may allow breaks between sections. Check the assessment instructions for specific details. If you must leave due to an emergency, contact support immediately.'
    },
    {
      id: 'results-timeline',
      question: 'When will I receive my assessment results?',
      answer: 'Results are typically available immediately after completing the assessment. However, some assessments may require manual review and scoring, which can take 3-5 business days. You will be notified via email when your results are ready, and they will be available in your dashboard.'
    },
    {
      id: 'retaking-assessments',
      question: 'Can I retake an assessment if I\'m not satisfied with my score?',
      answer: 'Retaking policies vary by assessment and employer. Some assessments allow retakes after a waiting period, while others are one-time only. Check with your recruiter or the assessment instructions for specific retaking policies.'
    },
    {
      id: 'accessibility',
      question: 'Are accommodations available for candidates with disabilities?',
      answer: 'Yes, we provide various accommodations including extended time, screen readers compatibility, keyboard navigation, and alternative formats. Contact our support team at least 48 hours before your assessment to arrange accommodations.'
    },
    {
      id: 'privacy-security',
      question: 'How is my data protected during assessments?',
      answer: 'We use industry-standard encryption and security measures to protect your data. All assessment sessions are monitored for security purposes only. Your personal information and results are kept confidential and shared only with authorized personnel as per our privacy policy.'
    },
    {
      id: 'mobile-devices',
      question: 'Can I take assessments on my mobile device?',
      answer: 'While our platform is responsive, we strongly recommend using a desktop or laptop computer for the best experience. Some assessments may not be compatible with mobile devices due to their interactive nature and security requirements.'
    }
  ];

  const filteredFAQs = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    setShowSuccessAlert(true);
    setContactForm({ subject: '', message: '', priority: 'medium' });
    setTimeout(() => setShowSuccessAlert(false), 5000);
  };

  const supportChannels = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      availability: 'Available 24/7',
      action: 'Start Chat',
      color: '#fdf2f8',
      textColor: '#b14365',
      borderColor: '#b14365'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us for urgent technical issues',
      availability: 'Mon-Fri, 9AM-6PM EST',
      action: '+1-800-SUPPORT',
      color: '#f3e8ff',
      textColor: '#743cbd',
      borderColor: '#743cbd'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us detailed questions or feedback',
      availability: 'Response within 24 hours',
      action: 'support@talenttest.com',
      color: '#fff7ed',
      textColor: '#FD4C00',
      borderColor: '#FD4C00'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold" style={{ color: '#3F3F3F' }}>Support & FAQ</h1>
        <p className="text-lg" style={{ color: '#b14365' }}>
          Get help with your assessments and find answers to common questions
        </p>
      </div>

      {/* Success Alert */}
      {showSuccessAlert && (
        <Alert style={{ borderColor: '#b14365', backgroundColor: '#fdf2f8' }}>
          <CheckCircle className="h-4 w-4" style={{ color: '#b14365' }} />
          <AlertDescription style={{ color: '#b14365' }}>
            Your support request has been submitted successfully. We'll get back to you within 24 hours.
          </AlertDescription>
        </Alert>
      )}

      {/* Support Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {supportChannels.map((channel) => {
          const Icon = channel.icon;
          return (
            <Card key={channel.title} className="hover:shadow-lg transition-all duration-200" style={{ backgroundColor: channel.color, borderColor: channel.borderColor, border: '2px solid' }}>
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Icon className="h-6 w-6" style={{ color: channel.textColor }} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold" style={{ color: '#3F3F3F' }}>{channel.title}</h3>
                  <p className="text-sm" style={{ color: '#b14365' }}>{channel.description}</p>
                  <div className="flex items-center justify-center space-x-1 text-xs" style={{ color: '#3F3F3F' }}>
                    <Clock className="h-3 w-3" />
                    <span>{channel.availability}</span>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  variant={channel.title === 'Live Chat' ? 'default' : 'outline'}
                  style={channel.title === 'Live Chat' ? { backgroundColor: '#b14365', color: 'white' } : { borderColor: channel.borderColor, color: channel.textColor }}
                >
                  {channel.action}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FAQ Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#3F3F3F' }}>
                <HelpCircle className="h-5 w-5" style={{ color: '#b14365' }} />
                <span>Frequently Asked Questions</span>
              </CardTitle>
              <CardDescription style={{ color: '#b14365' }}>
                Find quick answers to the most common questions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search FAQ */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4" style={{ color: '#b14365' }} />
                <Input
                  placeholder="Search FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  style={{ borderColor: '#3F3F3F' }}
                />
              </div>

              {/* FAQ Accordion */}
              <Accordion type="single" collapsible className="space-y-2">
                {filteredFAQs.map((faq) => (
                  <AccordionItem 
                    key={faq.id} 
                    value={faq.id}
                    className="rounded-lg px-4 hover:bg-gray-50"
                    style={{ border: '1px solid #3F3F3F' }}
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-medium" style={{ color: '#3F3F3F' }}>{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4" style={{ color: '#b14365' }}>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {filteredFAQs.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="mx-auto h-12 w-12 mb-4" style={{ color: '#b14365' }} />
                  <p style={{ color: '#3F3F3F' }}>No FAQs found matching your search.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="space-y-6">
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle style={{ color: '#3F3F3F' }}>Contact Support</CardTitle>
              <CardDescription style={{ color: '#b14365' }}>
                Can't find what you're looking for? Send us a message.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: '#3F3F3F' }}>
                    Subject
                  </label>
                  <Input
                    placeholder="Briefly describe your issue..."
                    value={contactForm.subject}
                    onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                    required
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: '#3F3F3F' }}>
                    Priority
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['low', 'medium', 'high'].map((priority) => (
                      <Button
                        key={priority}
                        type="button"
                        variant={contactForm.priority === priority ? "default" : "outline"}
                        size="sm"
                        onClick={() => setContactForm(prev => ({ ...prev, priority }))}
                        style={contactForm.priority === priority ? { backgroundColor: '#b14365', color: 'white' } : { borderColor: '#3F3F3F', color: '#3F3F3F' }}
                      >
                        {priority.charAt(0).toUpperCase() + priority.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: '#3F3F3F' }}>
                    Message
                  </label>
                  <Textarea
                    placeholder="Please provide as much detail as possible..."
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    required
                    style={{ borderColor: '#3F3F3F' }}
                  />
                </div>

                <Button type="submit" className="w-full" style={{ backgroundColor: '#b14365', color: 'white' }}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card className="shadow-lg" style={{ backgroundColor: '#fff7ed', borderColor: '#FD4C00' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: '#FD4C00' }}>
                <AlertTriangle className="h-5 w-5" />
                <span>Quick Tips</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#FD4C00' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Clear your browser cache if experiencing issues</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#FD4C00' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Use Chrome or Firefox for best compatibility</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#FD4C00' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Ensure stable internet connection before starting</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: '#FD4C00' }}></div>
                  <span style={{ color: '#3F3F3F' }}>Contact support immediately for technical issues</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resources */}
          <Card className="shadow-lg" style={{ backgroundColor: '#FFFFFF', borderColor: '#3F3F3F' }}>
            <CardHeader>
              <CardTitle style={{ color: '#3F3F3F' }}>Additional Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                <Video className="mr-2 h-4 w-4" />
                Video Tutorials
              </Button>
              <Button variant="outline" className="w-full justify-start" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                <FileText className="mr-2 h-4 w-4" />
                User Guide (PDF)
              </Button>
              <Button variant="outline" className="w-full justify-start" style={{ borderColor: '#3F3F3F', color: '#3F3F3F' }}>
                <Headphones className="mr-2 h-4 w-4" />
                System Requirements
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}