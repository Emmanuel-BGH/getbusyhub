import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Tag,
  ExternalLink,
} from "lucide-react";
import { projects } from "@/data/projectData";

const ProjectDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 text-center">
          <p className="text-xl text-muted-foreground">
            Project not found.
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  // ✅ Related projects (same category, exclude current)
  const relatedProjects = projects
    .filter(
      (p) =>
        p.slug !== project.slug &&
        p.category === project.category
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-8 lg:px-10">
          {/* Back Button */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative my-8 rounded-2xl overflow-hidden"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 lg:h-[350px] object-cover"
            />
          </motion.div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-4">
            <div className="inline-flex items-center gap-1">
              <Tag className="w-4 h-4" />
              {project.category}
            </div>

            <div className="inline-flex items-center gap-1">
              <Layers className="w-4 h-4" />
              {project.stack.join(", ")}
            </div>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl lg:text-4xl font-bold mb-6"
          >
            {project.title}
          </motion.h1>

          {/* Overview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="prose lg:prose-xl max-w-none text-muted-foreground"
          >
            <p>{project.description}</p>

            <p>
              This project focused on delivering a clean, scalable,
              and user-friendly solution while maintaining performance
              and modern design standards.
            </p>
          </motion.div>

          {/* External Link */}
          {project.link && (
            <div className="mt-8">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                View Live Project
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-20"
            >
              <h2 className="text-2xl font-bold mb-8">
                Related Projects
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProjects.map((item, index) => (
                  <motion.article
                    key={item.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <Link
                      to={`/projects/${item.slug}`}
                      className="block"
                    >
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
                            {item.description}
                          </p>

                          <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                            View Project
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

export default ProjectDetails;
