import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Users, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface PremiumCourseCardProps {
  id: string;
  title: string;
  description: string;
  instructor: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  students: number;
  duration: string;
  image?: string;
  gradient: string;
  badge?: string;
}

export function PremiumCourseCard({
  id,
  title,
  description,
  instructor,
  level,
  rating,
  students,
  duration,
  image,
  gradient,
  badge,
}: PremiumCourseCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-primary/50 transition-all duration-300 group shadow-md hover:shadow-xl hover:shadow-primary/20">
        {/* Image Section */}
        <div className={`h-48 ${gradient} relative overflow-hidden`}>
          {image && (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
            />
          )}
          {badge && (
            <div className="absolute top-4 right-4">
              <Badge className="bg-accent hover:bg-accent/90">{badge}</Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          {/* Level Badge */}
          <div className="flex items-center justify-between">
            <Badge
              variant="outline"
              className={`${
                level === "Beginner"
                  ? "bg-green-500/10 text-green-700 dark:text-green-400"
                  : level === "Intermediate"
                    ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                    : "bg-red-500/10 text-red-700 dark:text-red-400"
              }`}
            >
              {level}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm font-semibold">{rating}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>

          {/* Instructor */}
          <p className="text-xs font-medium text-primary">{instructor}</p>

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{students.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{duration}</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link to={`/course/${id}`} className="block pt-4">
            <Button
              className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
              size="sm"
            >
              Enroll Now
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}
