import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  FileUp, 
  Video, 
  BookOpen,
  GraduationCap,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  getCourses, 
  addCourse, 
  deleteCourse, 
  Course, 
  Lesson, 
  Quiz,
  generateId 
} from '@/lib/storage';
import { toast } from '@/hooks/use-toast';

/**
 * Instructor Dashboard
 * Allows creating and managing courses, lessons, and quizzes
 */

interface LessonFormData {
  title: string;
  content: string;
  videoUrl: string;
  files: { name: string; type: string }[];
}

interface QuizFormData {
  question: string;
  options: string[];
  correctAnswer: number;
}

const Instructor = () => {
  // State for courses list
  const [courses, setCourses] = useState<Course[]>([]);
  
  // State for course form
  const [showForm, setShowForm] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseCategory, setCourseCategory] = useState('Development');
  const [lessons, setLessons] = useState<LessonFormData[]>([]);
  const [quizzes, setQuizzes] = useState<QuizFormData[]>([]);

  // Load courses on mount
  useEffect(() => {
    setCourses(getCourses());
  }, []);

  /**
   * Add a new lesson to the form
   */
  const addLesson = () => {
    setLessons([...lessons, {
      title: '',
      content: '',
      videoUrl: '',
      files: []
    }]);
  };

  /**
   * Update a lesson field
   */
  const updateLesson = (index: number, field: keyof LessonFormData, value: string | { name: string; type: string }[]) => {
    const updated = [...lessons];
    updated[index] = { ...updated[index], [field]: value };
    setLessons(updated);
  };

  /**
   * Remove a lesson
   */
  const removeLesson = (index: number) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  /**
   * Simulate file upload (just captures filename)
   */
  const handleFileUpload = (lessonIndex: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files).map(file => ({
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE'
      }));
      const updated = [...lessons];
      updated[lessonIndex].files = [...updated[lessonIndex].files, ...newFiles];
      setLessons(updated);
    }
  };

  /**
   * Add a new quiz question
   */
  const addQuiz = () => {
    setQuizzes([...quizzes, {
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }]);
  };

  /**
   * Update a quiz field
   */
  const updateQuiz = (index: number, field: string, value: string | number | string[]) => {
    const updated = [...quizzes];
    if (field === 'options') {
      updated[index].options = value as string[];
    } else if (field === 'correctAnswer') {
      updated[index].correctAnswer = value as number;
    } else {
      updated[index].question = value as string;
    }
    setQuizzes(updated);
  };

  /**
   * Remove a quiz question
   */
  const removeQuiz = (index: number) => {
    setQuizzes(quizzes.filter((_, i) => i !== index));
  };

  /**
   * Save the course to localStorage
   */
  const saveCourse = () => {
    if (!courseTitle.trim()) {
      toast({
        title: "Error",
        description: "Please enter a course title",
        variant: "destructive"
      });
      return;
    }

    if (lessons.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one lesson",
        variant: "destructive"
      });
      return;
    }

    // Convert form data to Course format
    const formattedLessons: Lesson[] = lessons.map(l => ({
      id: generateId(),
      title: l.title,
      content: l.content,
      videoUrl: l.videoUrl || undefined,
      files: l.files
    }));

    const formattedQuizzes: Quiz[] = quizzes.map(q => ({
      id: generateId(),
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer
    }));

    // Add course
    addCourse({
      title: courseTitle,
      description: courseDescription,
      category: courseCategory,
      lessons: formattedLessons,
      quizzes: formattedQuizzes
    });

    // Reset form
    resetForm();
    setCourses(getCourses());

    toast({
      title: "Course Created!",
      description: `"${courseTitle}" has been saved successfully.`
    });
  };

  /**
   * Reset the form to initial state
   */
  const resetForm = () => {
    setCourseTitle('');
    setCourseDescription('');
    setCourseCategory('Development');
    setLessons([]);
    setQuizzes([]);
    setShowForm(false);
  };

  /**
   * Delete a course
   */
  const handleDeleteCourse = (courseId: string, title: string) => {
    deleteCourse(courseId);
    setCourses(getCourses());
    toast({
      title: "Course Deleted",
      description: `"${title}" has been removed.`
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Instructor Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create and manage your courses. Add lessons, video content, files, and quizzes.
          </p>
        </motion.div>

        {/* Create Course Button */}
        {!showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Button onClick={() => setShowForm(true)} className="gap-2" size="lg">
              <Plus className="h-5 w-5" />
              Create New Course
            </Button>
          </motion.div>
        )}

        {/* Course Creation Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12"
            >
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Edit2 className="h-5 w-5" />
                      Create New Course
                    </CardTitle>
                    <Button variant="ghost" size="icon" onClick={resetForm}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Course Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Course Title *</Label>
                        <Input
                          id="title"
                          value={courseTitle}
                          onChange={(e) => setCourseTitle(e.target.value)}
                          placeholder="e.g., Introduction to JavaScript"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                          id="category"
                          value={courseCategory}
                          onChange={(e) => setCourseCategory(e.target.value)}
                          placeholder="e.g., Development"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={courseDescription}
                        onChange={(e) => setCourseDescription(e.target.value)}
                        placeholder="Describe what students will learn..."
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Lessons Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        Lessons ({lessons.length})
                      </h3>
                      <Button variant="outline" size="sm" onClick={addLesson} className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Lesson
                      </Button>
                    </div>

                    {lessons.length === 0 && (
                      <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                        <BookOpen className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                        <p className="text-muted-foreground">No lessons yet. Add your first lesson!</p>
                      </div>
                    )}

                    {lessons.map((lesson, index) => (
                      <Card key={index} className="bg-secondary/30">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-4">
                            <Badge variant="secondary">Lesson {index + 1}</Badge>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => removeLesson(index)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label>Lesson Title</Label>
                              <Input
                                value={lesson.title}
                                onChange={(e) => updateLesson(index, 'title', e.target.value)}
                                placeholder="Lesson title"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Content</Label>
                              <Textarea
                                value={lesson.content}
                                onChange={(e) => updateLesson(index, 'content', e.target.value)}
                                placeholder="Lesson content..."
                                rows={3}
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label className="flex items-center gap-2">
                                <Video className="h-4 w-4" />
                                Video URL (YouTube/Vimeo embed)
                              </Label>
                              <Input
                                value={lesson.videoUrl}
                                onChange={(e) => updateLesson(index, 'videoUrl', e.target.value)}
                                placeholder="https://www.youtube.com/embed/..."
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label className="flex items-center gap-2">
                                <FileUp className="h-4 w-4" />
                                Attach Files (PDF, PPT, Images)
                              </Label>
                              <Input
                                type="file"
                                multiple
                                accept=".pdf,.ppt,.pptx,.png,.jpg,.jpeg"
                                onChange={(e) => handleFileUpload(index, e)}
                                className="cursor-pointer"
                              />
                              {lesson.files.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                  {lesson.files.map((file, fileIndex) => (
                                    <Badge key={fileIndex} variant="outline">
                                      {file.name}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Quiz Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <HelpCircle className="h-5 w-5" />
                        Quiz Questions ({quizzes.length})
                      </h3>
                      <Button variant="outline" size="sm" onClick={addQuiz} className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Question
                      </Button>
                    </div>

                    {quizzes.length === 0 && (
                      <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                        <HelpCircle className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                        <p className="text-muted-foreground">No quiz questions yet. Add questions for students to test their knowledge!</p>
                      </div>
                    )}

                    {quizzes.map((quiz, index) => (
                      <Card key={index} className="bg-secondary/30">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-4">
                            <Badge variant="secondary">Question {index + 1}</Badge>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => removeQuiz(index)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label>Question</Label>
                              <Input
                                value={quiz.question}
                                onChange={(e) => updateQuiz(index, 'question', e.target.value)}
                                placeholder="Enter your question..."
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Options (select the correct one)</Label>
                              {quiz.options.map((option, optIndex) => (
                                <div key={optIndex} className="flex items-center gap-2">
                                  <input
                                    type="radio"
                                    name={`quiz-${index}-correct`}
                                    checked={quiz.correctAnswer === optIndex}
                                    onChange={() => updateQuiz(index, 'correctAnswer', optIndex)}
                                    className="h-4 w-4 text-primary"
                                  />
                                  <Input
                                    value={option}
                                    onChange={(e) => {
                                      const newOptions = [...quiz.options];
                                      newOptions[optIndex] = e.target.value;
                                      updateQuiz(index, 'options', newOptions);
                                    }}
                                    placeholder={`Option ${optIndex + 1}`}
                                    className="flex-1"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Save Button */}
                  <div className="flex gap-4 pt-4 border-t border-border">
                    <Button onClick={saveCourse} className="gap-2" size="lg">
                      <Save className="h-5 w-5" />
                      Save Course
                    </Button>
                    <Button variant="outline" onClick={resetForm} size="lg">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Existing Courses */}
        <div>
          <h2 className="font-display text-2xl font-bold mb-6">Your Courses</h2>
          
          {courses.length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed border-border rounded-lg">
              <BookOpen className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No courses yet</h3>
              <p className="text-muted-foreground mb-4">Create your first course to get started!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <Badge variant="secondary">{course.category}</Badge>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteCourse(course.id, course.title)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <h3 className="font-display text-lg font-semibold mb-2">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{course.lessons.length} Lessons</span>
                        <span>{course.quizzes.length} Questions</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Instructor;
