import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi2';

const testimonials = [
  {
    name: 'Machel Pildium',
    handle: '@machel',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
  },
  {
    name: 'Wilson Bator',
    handle: '@wilson',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
    extraContent: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
  },
  {
    name: 'Roger George',
    handle: '@roger',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
  },
  {
    name: 'Adison Dias',
    handle: '@adison',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
    extraContent: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
  },
  {
    name: 'Abram Lipshutz',
    handle: '@abram',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
  },
  {
    name: 'Jaylon Press',
    handle: '@jaylon',
    avatar: 'https://randomuser.me/api/portraits/men/6.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
  },
  {
    name: 'Zain Franci',
    handle: '@zain',
    avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
  },
  {
    name: 'Cristofer Carder',
    handle: '@cristofer',
    avatar: 'https://randomuser.me/api/portraits/men/8.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
  },
  {
    name: 'Dulce Rosser',
    handle: '@dulce',
    avatar: 'https://randomuser.me/api/portraits/women/9.jpg',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s.',
    extraContent: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] blur-gradient-purple opacity-15 -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] blur-gradient-violet opacity-20 translate-x-1/3" />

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
              <span>Wall of love</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our User Says
          </h2>
          <p className="text-muted-foreground">
            Our AI writing tool is designed to empower you with exceptional
            writing capabilities, making the writing process more efficient,
            accurate, and enjoyable.
          </p>
        </motion.div>

        {/* Testimonials Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 max-w-6xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="testimonial-card mb-6 break-inside-avoid"
            >
              {/* User Info */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-muted-foreground text-xs">{testimonial.handle}</p>
                </div>
              </div>

              {/* Content */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {testimonial.content}
              </p>
              {testimonial.extraContent && (
                <p className="text-muted-foreground text-sm leading-relaxed mt-3">
                  {testimonial.extraContent}
                </p>
              )}

              {/* Background Blur */}
              <div className="absolute -bottom-10 -right-10 w-20 h-20 blur-gradient-purple opacity-20 rounded-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* Show More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <button className="text-primary hover:text-primary/80 transition-colors font-medium">
            Show more...
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
