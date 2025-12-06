import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Play, 
  CheckCircle2, 
  Circle, 
  FileText, 
  Download,
  BookOpen,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProgressBar } from '@/components/courses/ProgressBar';
import { 
  getCourse, 
  Course, 
  Lesson,
  getCourseProgress,
  markLessonComplete,
  getCompletionPercentage,
  StudentProgress
} from '@/lib/storage';
import { toast } from '@/hooks/use-toast';

/**
 * Course view page
 * Displays course content, video player, lessons list, and progress tracking
 */

const CourseView = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [progress, setProgress] = useState<StudentProgress | null>(null);
  const [completionPercentage, setCompletionPercentage] = useState(0);

  useEffect(() => {
    if (courseId) {
      const courseData = getCourse(courseId);
      setCourse(courseData);
      
      if (courseData && courseData.lessons.length > 0) {
        setSelectedLesson(courseData.lessons[0]);
      }
      
      setProgress(getCourseProgress(courseId));
      setCompletionPercentage(getCompletionPercentage(courseId));
    }
  }, [courseId]);

  /**
   * Handle marking a lesson as complete
   * Updates localStorage and refreshes progress display
   */
  const handleMarkComplete = () => {
    if (!courseId || !selectedLesson) return;
    
    const updatedProgress = markLessonComplete(courseId, selectedLesson.id);
    setProgress(updatedProgress);
    setCompletionPercentage(getCompletionPercentage(courseId));
    
    toast({
      title: "Lesson Completed!",
      description: `"${selectedLesson.title}" has been marked as complete.`,
    });
  };

  /**
   * Check if a lesson is completed
   */
  const isLessonCompleted = (lessonId: string): boolean => {
    return progress?.lessonProgress[lessonId] ?? false;
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold mb-2">Course Not Found</h2>
          <p className="text-muted-foreground mb-6">The course you're looking for doesn't exist.</p>
          <Link to="/courses">
            <Button>Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <Link 
            to="/courses" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <Badge variant="secondary" className="mb-2">{course.category}</Badge>
              <h1 className="font-display text-2xl md:text-3xl font-bold mb-2">
                {course.title}
              </h1>
              <p className="text-muted-foreground">{course.description}</p>
            </div>
            
            <div className="flex items-center gap-4">
              <ProgressBar progress={completionPercentage} className="w-48" />
              {completionPercentage === 100 && (
                <Link to={`/quiz?course=${course.id}`}>
                  <Button className="gap-2">
                    <Award className="h-4 w-4" />
                    Take Quiz
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Video Player & Lesson Content */}
          <div className="lg:col-span-2 space-y-6">
            {selectedLesson && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedLesson.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Video Player */}
                  {selectedLesson.videoUrl && (
                    <Card className="overflow-hidden">
                      <div className="aspect-video bg-foreground/5">
                        <iframe
                          src={selectedLesson.videoUrl}
                          title={selectedLesson.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </Card>
                  )}

                  {/* Lesson Content */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <h2 className="font-display text-xl font-semibold mb-2">
                            {selectedLesson.title}
                          </h2>
                          {isLessonCompleted(selectedLesson.id) && (
                            <Badge className="bg-success text-success-foreground">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                        
                        {!isLessonCompleted(selectedLesson.id) && (
                          <Button onClick={handleMarkComplete} className="gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Mark Complete
                          </Button>
                        )}
                      </div>

                      <p className="text-muted-foreground leading-relaxed">
                        {selectedLesson.content}
                      </p>

                      {/* Attached Files */}
                      {selectedLesson.files.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-border">
                          <h3 className="font-semibold mb-3 flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Lesson Resources
                          </h3>
                          <div className="space-y-2">
                            {selectedLesson.files.map((file, index) => (
                              <div 
                                key={index}
                                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                              >
                                <div className="flex items-center gap-3">
                                  <Badge variant="outline">{file.type}</Badge>
                                  <span className="text-sm">{file.name}</span>
                                </div>
                                <Button variant="ghost" size="sm" className="gap-2">
                                  <Download className="h-4 w-4" />
                                  Download
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Sidebar - Lessons List */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <h3 className="font-display font-semibold mb-4">
                  Course Content
                </h3>
                <div className="space-y-2">
                  {course.lessons.map((lesson, index) => {
                    const isActive = selectedLesson?.id === lesson.id;
                    const isCompleted = isLessonCompleted(lesson.id);
                    
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setSelectedLesson(lesson)}
                        className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all ${
                          isActive 
                            ? 'bg-primary/10 text-primary' 
                            : 'hover:bg-secondary'
                        }`}
                      >
                        <div className="mt-0.5">
                          {isCompleted ? (
                            <CheckCircle2 className="h-5 w-5 text-success" />
                          ) : isActive ? (
                            <Play className="h-5 w-5" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-muted-foreground mb-1">
                            Lesson {index + 1}
                          </div>
                          <div className={`text-sm font-medium truncate ${
                            isActive ? 'text-primary' : ''
                          }`}>
                            {lesson.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quiz Section */}
                {course.quizzes.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <Link to={`/quiz?course=${course.id}`}>
                      <Button 
                        variant="outline" 
                        className="w-full gap-2"
                        disabled={completionPercentage < 100}
                      >
                        <Award className="h-4 w-4" />
                        {completionPercentage === 100 
                          ? 'Take Course Quiz' 
                          : 'Complete all lessons first'}
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseView;
