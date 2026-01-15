import { motion } from 'framer-motion';
import { HiSparkles, HiArrowRight } from 'react-icons/hi2';
import { HiOutlineLightBulb } from 'react-icons/hi2';
import { CheckCircle, Handshake, Zap } from 'lucide-react'

const aboutSections = [
  {
    icon: HiOutlineLightBulb,
    title: 'Innovation with Purpose',
    description: 'We don’t use technology for hype — every solution is built to solve real business problems.',
    hasLearnMore: false,
    gradient: 'from-primary/20 via-purple-500/10 to-transparent',
  },
  {
    icon: CheckCircle,
    title: 'Quality Engineering',
    description: 'Clean, secure, and scalable code is non-negotiable in everything we build.',
    gradient: 'from-purple-500/20 via-primary/10 to-transparent',
  },
  {
    icon: Handshake,
    title: 'Client-First Mindset',
    description: 'We listen, collaborate, and build solutions aligned with your business goals.',
    gradient: 'from-pink-500/20 via-purple-500/10 to-transparent',
  },
  {
    icon: Zap,
    title: 'Speed & Scalability',
    description: 'We move fast without breaking things, delivering solutions that scale as you grow.',
    gradient: 'from-pink-500/20 via-purple-500/10 to-transparent',
  },
];

const About = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] blur-gradient-purple opacity-20" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] blur-gradient-violet opacity-20 -translate-x-1/2" />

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
              <span>GetBusyHub (GBH)</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Core Values
          </h2>
        </motion.div>

        {/* About Cards */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {aboutSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative glass-card-hover p-8"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${section.gradient} rounded-2xl opacity-50`} />

              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
                <div className="icon-box shrink-0">
                  <section.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {section.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {section.description}
                  </p>
                  {section.hasLearnMore && (
                    <button className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium">
                      Learn more
                      <HiArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 blur-gradient-purple opacity-30 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
