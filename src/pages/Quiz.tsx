import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Award, 
  RotateCcw,
  BookOpen,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  getCourse, 
  getCourses, 
  Course, 
  Quiz as QuizType,
  saveQuizResult,
  getStudent
} from '@/lib/storage';
import { toast } from '@/hooks/use-toast';

/**
 * Quiz page component
 * Displays quiz questions, tracks answers, and shows results
 */

const Quiz = () => {
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('course');
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const allCourses = getCourses();
    setCourses(allCourses);
    
    if (courseId) {
      const course = getCourse(courseId);
      if (course && course.quizzes.length > 0) {
        setSelectedCourse(course);
      }
    }
  }, [courseId]);

  /**
   * Handle selecting an answer
   */
  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  /**
   * Move to next question
   */
  const nextQuestion = () => {
    if (currentQuestion < (selectedCourse?.quizzes.length || 0) - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  /**
   * Move to previous question
   */
  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  /**
   * Submit the quiz and calculate score
   */
  const submitQuiz = () => {
    if (!selectedCourse) return;

    let correctCount = 0;
    selectedCourse.quizzes.forEach((quiz, index) => {
      if (answers[index] === quiz.correctAnswer) {
        correctCount++;
      }
    });

    const percentage = Math.round((correctCount / selectedCourse.quizzes.length) * 100);
    setScore(percentage);
    setShowResults(true);

    // Save results to localStorage
    const passed = percentage >= 70;
    saveQuizResult(selectedCourse.id, percentage, passed);

    if (passed) {
      toast({
        title: "Congratulations! 🎉",
        description: "You passed the quiz and earned a certificate!"
      });
    }
  };

  /**
   * Reset quiz to try again
   */
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setScore(0);
  };

  /**
   * Select a different course
   */
  const selectCourse = (course: Course) => {
    setSelectedCourse(course);
    resetQuiz();
  };

  // If no course selected, show course selection
  if (!selectedCourse) {
    const coursesWithQuizzes = courses.filter(c => c.quizzes.length > 0);

    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 mb-4">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Course Quizzes
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select a course to take its quiz. Score 70% or higher to earn a certificate!
            </p>
          </motion.div>

          {coursesWithQuizzes.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No quizzes available</h3>
              <p className="text-muted-foreground mb-6">
                Create a course with quiz questions to get started.
              </p>
              <Link to="/instructor">
                <Button>Go to Instructor Dashboard</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coursesWithQuizzes.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className="cursor-pointer card-hover"
                    onClick={() => selectCourse(course)}
                  >
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <HelpCircle className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-display text-lg font-semibold mb-2">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {course.quizzes.length} Questions
                      </p>
                      <Button className="w-full">Start Quiz</Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  const quiz = selectedCourse.quizzes[currentQuestion];
  const progress = ((currentQuestion + 1) / selectedCourse.quizzes.length) * 100;

  // Show results
  if (showResults) {
    const passed = score >= 70;
    const student = getStudent();

    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="text-center">
              <CardContent className="p-8 md:p-12">
                <div className={`inline-flex items-center justify-center h-20 w-20 rounded-full mb-6 ${
                  passed ? 'bg-success/10' : 'bg-destructive/10'
                }`}>
                  {passed ? (
                    <CheckCircle2 className="h-10 w-10 text-success" />
                  ) : (
                    <XCircle className="h-10 w-10 text-destructive" />
                  )}
                </div>

                <h2 className="font-display text-3xl font-bold mb-2">
                  {passed ? 'Congratulations!' : 'Keep Learning!'}
                </h2>
                
                <p className="text-muted-foreground mb-6">
                  {passed 
                    ? "You've passed the quiz and earned a certificate!" 
                    : "You need 70% to pass. Review the material and try again."}
                </p>

                <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-secondary mb-8">
                  <span className="text-muted-foreground">Your Score:</span>
                  <span className={`text-4xl font-bold ${passed ? 'text-success' : 'text-destructive'}`}>
                    {score}%
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {passed ? (
                    <Link to={`/certificate?course=${selectedCourse.id}`}>
                      <Button size="lg" className="gap-2 w-full sm:w-auto">
                        <Award className="h-5 w-5" />
                        View Certificate
                      </Button>
                    </Link>
                  ) : (
                    <Button onClick={resetQuiz} size="lg" className="gap-2">
                      <RotateCcw className="h-5 w-5" />
                      Try Again
                    </Button>
                  )}
                  <Link to="/courses">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      Back to Courses
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  // Show quiz questions
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-2xl font-bold mb-2">{selectedCourse.title} - Quiz</h1>
            <div className="flex items-center gap-4">
              <Progress value={progress} className="flex-1" />
              <span className="text-sm text-muted-foreground">
                {currentQuestion + 1} of {selectedCourse.quizzes.length}
              </span>
            </div>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-xl font-semibold mb-6">{quiz.question}</h2>
                  
                  <div className="space-y-3">
                    {quiz.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          answers[currentQuestion] === index
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                            answers[currentQuestion] === index
                              ? 'border-primary bg-primary'
                              : 'border-muted-foreground'
                          }`}>
                            {answers[currentQuestion] === index && (
                              <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                            )}
                          </div>
                          <span>{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button 
              variant="outline" 
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            
            {currentQuestion === selectedCourse.quizzes.length - 1 ? (
              <Button 
                onClick={submitQuiz}
                disabled={answers.length !== selectedCourse.quizzes.length}
                className="gap-2"
              >
                Submit Quiz
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button 
                onClick={nextQuestion}
                disabled={answers[currentQuestion] === undefined}
                className="gap-2"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
