import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const Newsletter = () => {
  return (
    <section className="py-16 border-t border-border/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Text */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              News & Update
            </h3>
            <p className="text-muted-foreground">
              Keep up to date with everything about our tool
            </p>
          </div>

          {/* Form */}
          <form className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="custom-input flex-1 md:w-80"
            />
            <Button variant="primary" size='lg'>Subscribe</Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
