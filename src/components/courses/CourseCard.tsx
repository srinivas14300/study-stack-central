import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, FileText, Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Course, getCompletionPercentage } from '@/lib/storage';

/**
 * Course card component for displaying course information
 * Shows course title, description, lesson count, and progress
 */

interface CourseCardProps {
  course: Course;
  showProgress?: boolean;
  index?: number;
}

export const CourseCard = ({ course, showProgress = false, index = 0 }: CourseCardProps) => {
  const progress = showProgress ? getCompletionPercentage(course.id) : 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden card-hover border-border/50 bg-card">
        {/* Thumbnail */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <BookOpen className="h-10 w-10 text-primary" />
            </div>
          </div>
          {/* Category Badge */}
          <Badge 
            variant="secondary" 
            className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm"
          >
            {course.category}
          </Badge>
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <Play className="h-6 w-6 text-primary-foreground ml-1" />
            </div>
          </div>
        </div>

        <CardContent className="p-5">
          {/* Title */}
          <h3 className="font-display text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          
          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {course.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <span className="flex items-center gap-1">
              <FileText className="h-3.5 w-3.5" />
              {course.lessons.length} Lessons
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {course.lessons.length * 15} min
            </span>
          </div>

          {/* Progress Bar (if showing progress) */}
          {showProgress && (
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-primary">{progress}%</span>
              </div>
              <div className="progress-bar h-2">
                <div 
                  className="progress-bar-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Button */}
          <Link to={`/course/${course.id}`}>
            <Button className="w-full" variant={progress > 0 ? "default" : "outline"}>
              {progress > 0 ? 'Continue Learning' : 'Start Course'}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
};
