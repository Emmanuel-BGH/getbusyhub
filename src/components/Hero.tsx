import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HiSparkles } from 'react-icons/hi2';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] blur-gradient-purple opacity-40 -translate-x-1/2 -translate-y-1/4" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] blur-gradient-violet opacity-30 translate-x-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <div className="section-badge">
              <HiSparkles className="w-4 h-4" />
              <span>Your Ultimate Creative Companion!</span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
          >
            Elevate Your Content with Our
            <br />
            <span className="gradient-text">AI-Powered Writing Tool</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Highly customizable Tailwind CSS template for AI - Tool, Startup, Software, App and Product Sites. 
            Comes with everything you need - pages, features, sections, components and more that you can easily customize.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button variant="hero" size="hero">
              Start Your Free Trial
            </Button>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-5xl mx-auto"
        >
          <div className="hero-image-container">
            {/* Mock App Interface */}
            <div className="bg-card p-6">
              {/* Window Controls */}
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>

              <div className="flex gap-6">
                {/* Sidebar */}
                <div className="w-48 space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="h-8 rounded-lg bg-secondary/60"
                      style={{ width: `${70 + Math.random() * 30}%` }}
                    />
                  ))}
                </div>

                {/* Main Content */}
                <div className="flex-1 space-y-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="flex gap-3">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <div
                          key={j}
                          className="h-4 rounded bg-muted/40"
                          style={{ width: `${50 + Math.random() * 80}px` }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gradient Bottom Border */}
            <div className="h-1.5 bg-gradient-to-r from-primary via-purple-500 to-primary" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
