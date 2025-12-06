import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Hero } from '@/components/sections/Hero';
import { FeaturedSection } from '@/components/sections/FeaturedSection';
import { PremiumCourseCard } from '@/components/sections/PremiumCourseCard';
import { getCourses, initializeSampleData, Course } from '@/lib/storage';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    initializeSampleData();
    setCourses(getCourses());
  }, []);

  const gradients = [
    "from-blue-400 via-blue-500 to-purple-600",
    "from-purple-400 via-pink-500 to-red-500",
    "from-green-400 via-teal-500 to-blue-500",
    "from-orange-400 via-red-500 to-pink-500",
    "from-cyan-400 via-blue-500 to-purple-600",
    "from-pink-400 via-purple-500 to-indigo-600",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Featured Courses Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <Badge className="mb-4 bg-accent/20 text-accent hover:bg-accent/30">
              Explore Courses
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Popular Courses This Week
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover our most sought-after courses and start learning today
            </p>
          </motion.div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.slice(0, 6).map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <PremiumCourseCard
                  id={course.id}
                  title={course.title}
                  description={course.description}
                  instructor={course.instructor}
                  level={course.level as "Beginner" | "Intermediate" | "Advanced"}
                  rating={course.rating}
                  students={course.students}
                  duration={course.duration}
                  gradient={`bg-gradient-to-br ${gradients[index % gradients.length]}`}
                  badge={index === 0 ? "Popular" : index === 1 ? "New" : undefined}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Benefits Section */}
      <FeaturedSection />

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-y border-primary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                number: "10K+",
                label: "Active Learners",
                description: "Join our growing community",
              },
              {
                number: "500+",
                label: "Expert Courses",
                description: "Curated by industry leaders",
              },
              {
                number: "98%",
                label: "Satisfaction Rate",
                description: "Students love learning here",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {stat.label}
                </h3>
                <p className="text-muted-foreground">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-secondary to-accent p-12 md:p-20 text-white"
          >
            {/* Animated background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your Learning Journey?
              </h2>
              <p className="text-lg mb-8 text-white/90">
                Explore thousands of courses and unlock your potential with world-class instructors
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 transition-all duration-300 hover:shadow-lg">
                  Explore Courses
                </button>
                <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
