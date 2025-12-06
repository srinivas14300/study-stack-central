import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Animated progress bar component
 * Displays completion percentage with smooth animations
 */

interface ProgressBarProps {
  progress: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProgressBar = ({ 
  progress, 
  showLabel = true, 
  size = 'md',
  className 
}: ProgressBarProps) => {
  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">Course Progress</span>
          <span className="font-semibold text-primary">{progress}%</span>
        </div>
      )}
      <div className={cn("progress-bar", heightClasses[size])}>
        <motion.div
          className="progress-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};
