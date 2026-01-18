import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
// import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Clients from '@/components/Clients';
import Contact from '@/components/Contact';
import Blog from '@/components/Blog';
import Projects from '@/components/Projects';
import CTA from '@/components/CTA';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Services />
      <About />
      {/* <Pricing /> */}
      <Projects />
      <Testimonials />
      <Clients />
      <Contact />
      <Blog />
      <CTA />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
