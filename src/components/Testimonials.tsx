import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Machel Pildium",
    handle: "@machel",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
  },
  {
    id: 2,
    name: "Wilson Bator",
    handle: "@wilson",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
    extraContent:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 3,
    name: "Roger George",
    handle: "@roger",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
  },
  {
    id: 4,
    name: "Adison Dias",
    handle: "@adison",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
    extraContent:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 5,
    name: "Abram Lipshutz",
    handle: "@abram",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
  },
  {
    id: 6,
    name: "Jaylon Press",
    handle: "@jaylon",
    avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
  },
  {
    id: 7,
    name: "Zain Franci",
    handle: "@zain",
    avatar: "https://randomuser.me/api/portraits/men/7.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
  },
  {
    id: 8,
    name: "Cristofer Carder",
    handle: "@cristofer",
    avatar: "https://randomuser.me/api/portraits/men/8.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
  },
  {
    id: 9,
    name: "Dulce Rosser",
    handle: "@dulce",
    avatar: "https://randomuser.me/api/portraits/women/9.jpg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
    extraContent:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = -2; i <= 2; i++) {
      let index = activeIndex + i;
      if (index < 0) index = testimonials.length + index;
      if (index >= testimonials.length) index = index - testimonials.length;
      result.push({ ...testimonials[index], position: i });
    }
    return result;
  };

  return (
    <section className="py-20 bg-background overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-badge">
            <Sparkles className="w-4 h-4" />
            <span>Wall of love</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What Our User Says
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our AI coding tool is designed to empower you with exceptional
            coding capabilities, making the coding process more efficient,
            accurate, and enjoyable.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Avatar Row */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-8">
            {getVisibleTestimonials().map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={false}
                animate={{
                  scale:
                    testimonial.position === 0
                      ? 1.3
                      : Math.abs(testimonial.position) === 1
                        ? 0.9
                        : 0.7,
                  opacity:
                    testimonial.position === 0
                      ? 1
                      : Math.abs(testimonial.position) === 1
                        ? 0.8
                        : 0.5,
                  zIndex:
                    testimonial.position === 0
                      ? 10
                      : 5 - Math.abs(testimonial.position),
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative cursor-pointer"
                onClick={() => {
                  const targetIndex = testimonials.findIndex(
                    (t) => t.id === testimonial.id
                  );
                  setActiveIndex(targetIndex);
                }}
              >
                <div
                  className={`relative ${testimonial.position === 0
                    ? "w-28 h-28 md:w-32 md:h-32"
                    : "w-16 h-16 md:w-20 md:h-20"
                    }`}
                >
                  {/* Decorative lines for center avatar */}
                  {testimonial.position === 0 && (
                    <>
                      <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-3 h-3">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-full h-full text-muted-foreground"
                        >
                          <path
                            d="M5 12h14M12 5l7 7-7 7"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                          />
                        </svg>
                      </div>
                      <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-3 h-3 rotate-180">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-full h-full text-muted-foreground"
                        >
                          <path
                            d="M5 12h14M12 5l7 7-7 7"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                          />
                        </svg>
                      </div>
                    </>
                  )}
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className={`w-full h-full rounded-full object-cover border-4 ${testimonial.position === 0
                      ? "border-primary shadow-xl"
                      : "border-background shadow-md"
                      }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Active Testimonial Info */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center max-w-2xl mx-auto"
            >
              {/* Handle Badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                {testimonials[activeIndex].handle}
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-foreground mb-1">
                {testimonials[activeIndex].name}
              </h3>

              {/* Quote */}
              <p className="text-muted-foreground leading-relaxed mt-4">
                "{testimonials[activeIndex].content}"
              </p>

              {/* Extra Content if exists */}
              {testimonials[activeIndex].extraContent && (
                <p className="text-muted-foreground/80 leading-relaxed mt-2 text-sm">
                  {testimonials[activeIndex].extraContent}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;