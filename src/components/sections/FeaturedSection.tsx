import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, TrendingUp, Award, Sparkles } from "lucide-react";

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

const features: FeatureProps[] = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Lightning Fast",
    description: "Experience blazing-fast load times with our optimized platform infrastructure.",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Smart Progress",
    description: "AI-powered personalized learning paths that adapt to your pace and style.",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Certifications",
    description: "Earn industry-recognized certificates upon course completion.",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Premium Content",
    description: "Access exclusive content from world-class instructors and experts.",
    gradient: "from-blue-400 to-cyan-500",
  },
];

export function FeaturedSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <Badge className="mb-4 bg-primary/20 text-primary hover:bg-primary/30">
            Why Choose Us
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Premium Learning Experience
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to master new skills and achieve your goals
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="h-full p-8 bg-gradient-to-br from-card/50 to-card border border-border/50 hover:border-primary/50 group cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
                <div className="space-y-4">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-12 border border-primary/20 backdrop-blur-sm text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Learning?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students already learning with LearnHub and unlock your potential.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50">
            Start Learning Today
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
