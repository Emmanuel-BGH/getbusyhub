import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi2';
import { Button } from '@/components/ui/button';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[400px] blur-gradient-purple opacity-20 -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 md:p-16 text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <div className="section-badge">
              <HiSparkles className="w-4 h-4" />
              <span>Try our tool for Free</span>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What are you waiting for?
          </h2>

          {/* Description */}
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Our AI writing tool is designed to empower you with exceptional
            writing capabilities, making the writing process more efficient,
            accurate, and enjoyable.
          </p>

          {/* CTA Button */}
          <Button variant="hero" size="hero">
            Get Started for Free
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
