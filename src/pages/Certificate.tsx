import { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import { 
  Download, 
  Award, 
  ArrowLeft, 
  GraduationCap,
  Edit2,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/components/AuthProvider';
import { 
  getCourse, 
  getCourses, 
  Course, 
  getStudent, 
  updateStudentInfo,
  getCourseProgress
} from '@/lib/storage';
import { toast } from '@/hooks/use-toast';

/**
 * Certificate page
 * Displays earned certificates and allows download
 */

const Certificate = () => {
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('course');
  const certificateRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [certificateId, setCertificateId] = useState('');
  const [completedAt, setCompletedAt] = useState('');

  useEffect(() => {
    const allCourses = getCourses();
    setCourses(allCourses);
    
    const student = getStudent();
    const storedName = student.name || '';
    // Get email from AuthProvider first, fallback to stored email
    const emailToUse = user?.email || student.email || '';
    
    // If no name stored but we have an email, extract name from email
    const nameToUse = storedName || (emailToUse ? emailToUse.split('@')[0] : '');
    
    setStudentName(nameToUse);
    setStudentEmail(emailToUse);

    if (courseId) {
      const course = getCourse(courseId);
      const progress = getCourseProgress(courseId);
      
      if (course && progress?.certificateId) {
        setSelectedCourse(course);
        setCertificateId(progress.certificateId);
        setCompletedAt(progress.completedAt || new Date().toISOString());
      }
    }
  }, [courseId, user]);

  /**
   * Get courses that have earned certificates
   */
  const getEarnedCertificates = () => {
    return courses.filter(course => {
      const progress = getCourseProgress(course.id);
      return progress?.certificateId;
    });
  };

  /**
   * Save student name
   */
  const saveName = () => {
    if (studentName.trim()) {
      updateStudentInfo(studentName, studentEmail);
      setEditingName(false);
      toast({
        title: "Name Saved",
        description: "Your name has been updated on all certificates."
      });
    }
  };

  /**
   * Download certificate as image
   */
  const downloadCertificate = async () => {
    if (!certificateRef.current || !studentName.trim()) {
      toast({
        title: "Enter Your Name",
        description: "Please enter your name to download the certificate.",
        variant: "destructive"
      });
      return;
    }

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = `certificate-${selectedCourse?.title.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      toast({
        title: "Certificate Downloaded!",
        description: "Your certificate has been saved as an image."
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "There was an error downloading your certificate.",
        variant: "destructive"
      });
    }
  };

  /**
   * Format date for display
   */
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // If no course selected, show list of earned certificates
  if (!selectedCourse) {
    const earnedCertificates = getEarnedCertificates();

    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-accent/10 mb-4">
              <Award className="h-8 w-8 text-accent" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Your Certificates
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View and download certificates for courses you've completed.
            </p>
          </motion.div>

          {/* Name Input */}
          <Card className="max-w-md mx-auto mb-8">
            <CardContent className="p-6">
              <div className="space-y-2">
                <Label>Your Name (for certificates)</Label>
                <div className="flex gap-2">
                  <Input
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                  <Button onClick={() => updateStudentInfo(studentName, studentEmail)}>
                    <Save className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {earnedCertificates.length === 0 ? (
            <div className="text-center py-16">
              <GraduationCap className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No certificates yet</h3>
              <p className="text-muted-foreground mb-6">
                Complete courses and pass quizzes with 70% or higher to earn certificates.
              </p>
              <Link to="/courses">
                <Button>Browse Courses</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {earnedCertificates.map((course, index) => {
                const progress = getCourseProgress(course.id);
                
                return (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="card-hover overflow-hidden">
                      <div className="h-32 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                        <Award className="h-16 w-16 text-accent" />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-display text-lg font-semibold mb-2">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Completed: {formatDate(progress?.completedAt || '')}
                        </p>
                        <Link to={`/certificate?course=${course.id}`}>
                          <Button className="w-full gap-2">
                            <Download className="h-4 w-4" />
                            View Certificate
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Show certificate for selected course
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link 
          to="/certificate" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Certificates
        </Link>

        {/* Name Editor */}
        <Card className="max-w-md mx-auto mb-8">
          <CardContent className="p-6">
            <div className="space-y-2">
              <Label>Your Name on Certificate</Label>
              <div className="flex gap-2">
                <Input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name"
                  disabled={!editingName}
                />
                {editingName ? (
                  <Button onClick={saveName}>
                    <Save className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button variant="outline" onClick={() => setEditingName(true)}>
                    <Edit2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certificate Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={certificateRef}
            className="bg-white p-8 md:p-16 rounded-lg shadow-2xl border-8 border-double border-primary/30"
          >
            <div className="text-center">
              {/* Logo */}
              <div className="flex justify-center mb-6">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="h-10 w-10 text-primary" />
                </div>
              </div>

              {/* Header */}
              <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                Certificate of Completion
              </h1>
              <div className="w-32 h-1 bg-accent mx-auto mb-8" />

              {/* Body */}
              <p className="text-muted-foreground text-lg mb-4">
                This is to certify that
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                {studentName || 'Your Name'}
              </h2>
              <p className="text-muted-foreground text-lg mb-4">
                has successfully completed the course
              </p>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-primary mb-8">
                {selectedCourse.title}
              </h3>

              {/* Award Icon */}
              <div className="flex justify-center mb-8">
                <Award className="h-16 w-16 text-accent" />
              </div>

              {/* Footer */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground pt-8 border-t border-border">
                <div>
                  <strong>Date:</strong> {formatDate(completedAt)}
                </div>
                <div>
                  <strong>Certificate ID:</strong> {certificateId}
                </div>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <div className="text-center mt-8">
            <Button onClick={downloadCertificate} size="lg" className="gap-2">
              <Download className="h-5 w-5" />
              Download Certificate
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Certificate;
