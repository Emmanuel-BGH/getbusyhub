import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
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
        <div className="pt-32 pb-20 container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-lg">
            Project not found.
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  // Related projects (same category, exclude current)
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

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          {/* Project Media (Video preferred, fallback to image) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden mb-8"
          >
            {project.video ? (
              <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-video object-cover"
              />
            ) : (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full aspect-video object-cover"
              />
            )}
          </motion.div>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-4 mb-6"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Tag className="w-4 h-4" />
              {project.category}
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Layers className="w-4 h-4" />
              {project.stack.join(", ")}
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-6"
          >
            {project.title}
          </motion.h1>

          {/* Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="prose prose-lg max-w-none mb-12"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              {project.description}
            </p>

            <p className="text-muted-foreground leading-relaxed mt-4">
              This project focused on delivering a clean,
              scalable, and user-friendly solution while
              maintaining strong performance and modern
              design standards.
            </p>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            <div className="bg-muted rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Key Features
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Responsive layout across devices</li>
                <li>Reusable component architecture</li>
                <li>Smooth animations and transitions</li>
                <li>Optimized UI performance</li>
              </ul>
            </div>

            <div className="bg-muted rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                My Role
              </h3>
              <p className="text-muted-foreground">
                I handled the UI implementation, component
                structure, responsiveness, and overall
                user experience of the project.
              </p>
            </div>
          </motion.div>

          {/* External Link */}
          {project.link && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-16"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                View Live Project
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Related Projects
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {relatedProjects.map((item, index) => (
                  <motion.div
                    key={item.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={`/projects/${item.slug}`}>
                      <div className="group rounded-xl overflow-hidden bg-muted">
                        {/* Thumbnail */}
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>

                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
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
