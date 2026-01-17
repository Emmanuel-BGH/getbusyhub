import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, Calendar, Tag, User } from "lucide-react";
import { blogPosts } from "@/data/blogData";

const BlogDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 text-center">
          <p className="text-xl text-muted-foreground">Post not found.</p>
        </main>
        <Footer />
      </div>
    );
  }

  // ✅ Related posts: share at least one category, exclude current post
  const relatedPosts = blogPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        p.categories.some((cat) => post.categories.includes(cat))
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-8 lg:px-10">

          {/* Back Button */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative my-8 rounded-2xl overflow-hidden"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 lg:h-[350px] object-cover"
            />
          </motion.div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="inline-flex items-center gap-1">
              <User className="w-4 h-4" />
              {post.author}
            </div>
            <div className="inline-flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>
            <div className="inline-flex items-center gap-1">
              <Tag className="w-4 h-4" />
              {post.categories.join(", ")}
            </div>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl lg:text-4xl font-bold mb-6"
          >
            {post.title}
          </motion.h1>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="prose lg:prose-xl max-w-none text-muted-foreground"
          >
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
              vulputate, sapien non sodales blandit, felis erat euismod leo,
              ac scelerisque augue justo non odio.
            </p>
            <p>
              Nulla facilisi. Integer nec erat sit amet lectus vehicula
              scelerisque. Donec at finibus mi.
            </p>
            <p>
              Phasellus vulputate sem sit amet tellus laoreet, vitae ultricies
              purus iaculis.
            </p>
          </motion.div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-20"
            >
              <h2 className="text-2xl font-bold mb-8">Related Articles</h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <Link to={`/blog/${item.slug}`} className="block">
                      <div className="card-destination bg-background overflow-hidden">
                        {/* Image */}
                        <div className="relative overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                            {item.title}
                          </h3>

                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {item.excerpt}
                          </p>

                          <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                            Read Article
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetails;
