import { motion } from 'framer-motion';
import { 
  SiGoogle, 
  SiMeta, 
  SiApple, 
  SiAmazon, 
  SiNetflix,
  SiSpotify,
  SiSlack
} from 'react-icons/si';

const clients = [
  { icon: SiGoogle, name: 'Google' },
  { icon: SiMeta, name: 'Meta' },
  { icon: SiApple, name: 'Apple' },
  { icon: SiSlack, name: 'Slack' },
  { icon: SiAmazon, name: 'Amazon' },
  { icon: SiNetflix, name: 'Netflix' },
  { icon: SiSpotify, name: 'Spotify' },
];

const Clients = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Scrolling Container */}
          <div className="overflow-hidden">
            <div className="scroll-container">
              {/* First Set */}
              {clients.map((client, index) => (
                <div
                  key={`first-${index}`}
                  className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-pointer shrink-0"
                >
                  <client.icon className="w-8 h-8 text-foreground" />
                  <span className="text-foreground font-medium whitespace-nowrap hidden sm:block">
                    {client.name}
                  </span>
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {clients.map((client, index) => (
                <div
                  key={`second-${index}`}
                  className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-pointer shrink-0"
                >
                  <client.icon className="w-8 h-8 text-foreground" />
                  <span className="text-foreground font-medium whitespace-nowrap hidden sm:block">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;
