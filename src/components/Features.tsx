import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi2';
import {
  HiOutlineLightBulb,
  HiOutlineCheckCircle,
  HiOutlineShieldCheck,
  HiOutlineMicrophone,
  HiOutlineAdjustmentsHorizontal,
  HiOutlineDocumentText
} from 'react-icons/hi2';

const features = [
  {
    icon: HiOutlineLightBulb,
    title: 'Intelligent Writing Assistance',
    description: 'Our AI writing tool analyzes your content, suggests improvements,',
  },
  {
    icon: HiOutlineCheckCircle,
    title: 'Grammar and Spell Check',
    description: 'Say goodbye to embarrassing typos and grammar mistakes',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Plagiarism Detection',
    description: 'Originality is key, and our AI writing tool helps you maintain it',
  },
  {
    icon: HiOutlineMicrophone,
    title: 'Voice to Text Conversion',
    description: 'Transform your spoken words into written text easily & effortlessly',
  },
  {
    icon: HiOutlineAdjustmentsHorizontal,
    title: 'Style and Tone Adaptation',
    description: 'Whether you need a professional, or positive tone it has everyone',
  },
  {
    icon: HiOutlineDocumentText,
    title: 'Content Generation',
    description: 'Need inspiration or assistance with generating content?',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] blur-gradient-purple opacity-20 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] blur-gradient-violet opacity-20 translate-x-1/3" />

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
              <span>Some of Main Features</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Key Features of Our Tool
          </h2>
          <p className="text-muted-foreground">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maiores possimus atque nemo natus repudiandae neque tempore culpa, suscipit maxime sint officiis? Iure rerum optio magni molestiae iste qui quia eaque!
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="feature-card group"
            >
              <div className="icon-box mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
