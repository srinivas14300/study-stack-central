/**
 * LocalStorage utility functions for the LMS
 * Handles all data persistence for courses, lessons, progress, and quizzes
 */

// Type definitions for our LMS data structures
export interface Lesson {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  files: { name: string; type: string }[];
  completed?: boolean;
}

export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  lessons: Lesson[];
  quizzes: Quiz[];
  createdAt: string;
  category: string;
  instructor?: string;
  level?: string;
  rating?: number;
  students?: number;
  duration?: string;
}

export interface StudentProgress {
  courseId: string;
  lessonProgress: { [lessonId: string]: boolean };
  quizScore?: number;
  quizCompleted?: boolean;
  certificateId?: string;
  completedAt?: string;
}

export interface Student {
  name: string;
  email: string;
  progress: { [courseId: string]: StudentProgress };
}

// Storage keys
const COURSES_KEY = 'lms_courses';
const STUDENT_KEY = 'lms_student';

/**
 * Get all courses from localStorage
 */
export const getCourses = (): Course[] => {
  const data = localStorage.getItem(COURSES_KEY);
  return data ? JSON.parse(data) : [];
};

/**
 * Save courses to localStorage
 */
export const saveCourses = (courses: Course[]): void => {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
};

/**
 * Add a new course
 */
export const addCourse = (course: Omit<Course, 'id' | 'createdAt'>): Course => {
  const courses = getCourses();
  const newCourse: Course = {
    ...course,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  courses.push(newCourse);
  saveCourses(courses);
  return newCourse;
};

/**
 * Update an existing course
 */
export const updateCourse = (courseId: string, updates: Partial<Course>): Course | null => {
  const courses = getCourses();
  const index = courses.findIndex(c => c.id === courseId);
  if (index === -1) return null;
  
  courses[index] = { ...courses[index], ...updates };
  saveCourses(courses);
  return courses[index];
};

/**
 * Delete a course
 */
export const deleteCourse = (courseId: string): boolean => {
  const courses = getCourses();
  const filtered = courses.filter(c => c.id !== courseId);
  if (filtered.length === courses.length) return false;
  
  saveCourses(filtered);
  return true;
};

/**
 * Get a single course by ID
 */
export const getCourse = (courseId: string): Course | null => {
  const courses = getCourses();
  return courses.find(c => c.id === courseId) || null;
};

/**
 * Get student data
 */
export const getStudent = (): Student => {
  const data = localStorage.getItem(STUDENT_KEY);
  return data ? JSON.parse(data) : { name: '', email: '', progress: {} };
};

/**
 * Save student data
 */
export const saveStudent = (student: Student): void => {
  localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
};

/**
 * Update student info (name, email)
 */
export const updateStudentInfo = (name: string, email: string): Student => {
  const student = getStudent();
  student.name = name;
  student.email = email;
  saveStudent(student);
  return student;
};

/**
 * Mark a lesson as completed
 */
export const markLessonComplete = (courseId: string, lessonId: string): StudentProgress => {
  const student = getStudent();
  
  if (!student.progress[courseId]) {
    student.progress[courseId] = {
      courseId,
      lessonProgress: {},
    };
  }
  
  student.progress[courseId].lessonProgress[lessonId] = true;
  saveStudent(student);
  
  return student.progress[courseId];
};

/**
 * Get progress for a specific course
 */
export const getCourseProgress = (courseId: string): StudentProgress | null => {
  const student = getStudent();
  return student.progress[courseId] || null;
};

/**
 * Calculate completion percentage for a course
 */
export const getCompletionPercentage = (courseId: string): number => {
  const course = getCourse(courseId);
  const progress = getCourseProgress(courseId);
  
  if (!course || course.lessons.length === 0) return 0;
  if (!progress) return 0;
  
  const completedCount = Object.values(progress.lessonProgress).filter(Boolean).length;
  return Math.round((completedCount / course.lessons.length) * 100);
};

/**
 * Save quiz results
 */
export const saveQuizResult = (courseId: string, score: number, passed: boolean): StudentProgress => {
  const student = getStudent();
  
  if (!student.progress[courseId]) {
    student.progress[courseId] = {
      courseId,
      lessonProgress: {},
    };
  }
  
  student.progress[courseId].quizScore = score;
  student.progress[courseId].quizCompleted = true;
  
  // If passed, generate certificate
  if (passed) {
    student.progress[courseId].certificateId = generateCertificateId();
    student.progress[courseId].completedAt = new Date().toISOString();
  }
  
  saveStudent(student);
  return student.progress[courseId];
};

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Generate a certificate ID (formatted for display)
 */
export const generateCertificateId = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'CERT-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Initialize with sample data if empty
 */
export const initializeSampleData = (): void => {
  const courses = getCourses();
  
  if (courses.length === 0) {
    const sampleCourses: Omit<Course, 'id' | 'createdAt'>[] = [
      {
        title: 'Introduction to Web Development',
        description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.',
        category: 'Development',
        instructor: 'Sarah Chen',
        level: 'Beginner',
        rating: 4.8,
        students: 2547,
        duration: '12 weeks',
        lessons: [
          {
            id: generateId(),
            title: 'Getting Started with HTML',
            content: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page semantically.',
            videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU',
            files: [{ name: 'html-cheatsheet.pdf', type: 'PDF' }],
          },
          {
            id: generateId(),
            title: 'CSS Fundamentals',
            content: 'CSS (Cascading Style Sheets) is used to style and layout web pages. Learn about selectors, properties, and responsive design.',
            videoUrl: 'https://www.youtube.com/embed/1PnVor36_40',
            files: [{ name: 'css-guide.pdf', type: 'PDF' }],
          },
          {
            id: generateId(),
            title: 'JavaScript Basics',
            content: 'JavaScript is a programming language that enables interactive web pages. It is an essential part of web applications.',
            videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
            files: [{ name: 'js-examples.zip', type: 'ZIP' }],
          },
        ],
        quizzes: [
          {
            id: generateId(),
            question: 'What does HTML stand for?',
            options: [
              'Hyper Text Markup Language',
              'High Tech Modern Language',
              'Hyper Transfer Markup Language',
              'Home Tool Markup Language',
            ],
            correctAnswer: 0,
          },
          {
            id: generateId(),
            question: 'Which CSS property is used to change text color?',
            options: ['font-color', 'text-color', 'color', 'foreground'],
            correctAnswer: 2,
          },
          {
            id: generateId(),
            question: 'What is the correct way to declare a JavaScript variable?',
            options: ['variable x = 5', 'let x = 5', 'v x = 5', 'x := 5'],
            correctAnswer: 1,
          },
        ],
      },
      {
        title: 'React for Beginners',
        description: 'Master React.js and build modern, interactive user interfaces with components.',
        category: 'Development',
        instructor: 'David Kumar',
        level: 'Intermediate',
        rating: 4.9,
        students: 3421,
        duration: '14 weeks',
        lessons: [
          {
            id: generateId(),
            title: 'Introduction to React',
            content: 'React is a JavaScript library for building user interfaces. Learn about components, JSX, and the virtual DOM.',
            videoUrl: 'https://www.youtube.com/embed/Tn6-PIqc4UM',
            files: [{ name: 'react-intro.pdf', type: 'PDF' }],
          },
          {
            id: generateId(),
            title: 'Components and Props',
            content: 'Components let you split the UI into independent, reusable pieces. Props are how components talk to each other.',
            videoUrl: 'https://www.youtube.com/embed/Y2hgEGPzTZY',
            files: [],
          },
        ],
        quizzes: [
          {
            id: generateId(),
            question: 'What is JSX?',
            options: [
              'A JavaScript framework',
              'A syntax extension for JavaScript',
              'A CSS preprocessor',
              'A database query language',
            ],
            correctAnswer: 1,
          },
          {
            id: generateId(),
            question: 'How do you pass data to a child component?',
            options: ['Using state', 'Using props', 'Using context only', 'Using localStorage'],
            correctAnswer: 1,
          },
        ],
      },
      {
        title: 'Advanced TypeScript Masterclass',
        description: 'Deep dive into TypeScript and master advanced patterns, generics, and decorators.',
        category: 'Development',
        instructor: 'Emily Rodriguez',
        level: 'Advanced',
        rating: 4.7,
        students: 1823,
        duration: '16 weeks',
        lessons: [],
        quizzes: [],
      },
      {
        title: 'UI/UX Design Fundamentals',
        description: 'Learn the principles of design, color theory, and create beautiful user experiences.',
        category: 'Design',
        instructor: 'Michael Zhang',
        level: 'Beginner',
        rating: 4.6,
        students: 2104,
        duration: '10 weeks',
        lessons: [],
        quizzes: [],
      },
      {
        title: 'Data Science with Python',
        description: 'Analyze data, build predictive models, and extract insights from datasets.',
        category: 'Data Science',
        instructor: 'Priya Patel',
        level: 'Intermediate',
        rating: 4.8,
        students: 2856,
        duration: '15 weeks',
        lessons: [],
        quizzes: [],
      },
      {
        title: 'Cloud Architecture with AWS',
        description: 'Design scalable, secure cloud solutions using Amazon Web Services.',
        category: 'Cloud',
        instructor: 'James Mitchell',
        level: 'Advanced',
        rating: 4.9,
        students: 1945,
        duration: '12 weeks',
        lessons: [],
        quizzes: [],
      },
    ];
    
    sampleCourses.forEach(course => addCourse(course));
  }
};
