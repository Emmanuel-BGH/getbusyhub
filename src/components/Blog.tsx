import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { blogPosts } from "@/data/blogData"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Blog = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Background Effects */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] blur-gradient-purple opacity-15 -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] blur-gradient-violet opacity-20 translate-x-1/3" />
      <div className="absolute top-0 left-1/2 w-[300px] h-[300px] blur-gradient-purple opacity-10 -translate-x-1/2" />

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
              <span>Read Our Latest Blogs</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Latest Blogs & News
          </h2>
          <p className="text-muted-foreground">
            Our AI coding tool is designed to empower you with exceptional
            coding capabilities, making the coding process more efficient,
            accurate, and enjoyable.
          </p>
        </motion.div>

        {/* Blog Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              variants={itemVariants}
              className="blog-card group cursor-pointer"
            >
              <Link to={`/blog/${post.slug}`}>
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Categories */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {post.categories.map((cat, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/80 text-primary-foreground text-xs rounded-full"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{post.author}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-5 md:mt-10"
          >
            <Button variant="primary" size="lg">
              <Link to="/blog" className="btn-primary inline-flex items-center gap-2">
                View All Posts
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
