import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi2';
import { Button } from '@/components/ui/button';
import { User, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] blur-gradient-purple opacity-15" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] blur-gradient-violet opacity-20" />
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] blur-gradient-purple opacity-10 translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="section-badge">
              <HiSparkles className="w-4 h-4" />
              <span>Need Any Help?</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contact With Us
          </h2>
          <p className="text-muted-foreground">
            Our AI writing tool is designed to empower you with exceptional
            writing capabilities, making the writing process more efficient,
            accurate, and enjoyable.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-xl mx-auto"
        >
          <form className="glass-card p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <div className="flex items-center justify-between custom-input cursor-pointer">
                <User />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 rounded-xl bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none "
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <div className="flex items-center justify-between custom-input cursor-pointer">
                <Mail />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 rounded-xl bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none "
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Type your message here..."
                className="custom-input resize-none"
              />
            </div>

            <Button variant="pricing" type="submit">
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
