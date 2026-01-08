import { motion } from "framer-motion";
import { Rocket, GraduationCap, Building2 } from "lucide-react";

const clientTypes = [
  {
    icon: Rocket,
    title: "Startups",
    description: "Launch your MVP faster with scalable solutions that grow with your business.",
    gradient: "from-primary to-accent",
  },
  {
    icon: GraduationCap,
    title: "Students",
    description: "Bring your academic projects to life with professional guidance and support.",
    gradient: "from-accent to-primary",
  },
  {
    icon: Building2,
    title: "Companies",
    description: "Enterprise-grade solutions that streamline operations and drive growth.",
    gradient: "from-primary to-accent",
  },
];

const Clients = () => {
  return (
    <section className="py-24 lg:py-32 relative bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Who We Serve
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Built for <span className="text-gradient">Everyone</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're a solo founder, a student with a vision, or an enterprise 
            seeking innovation – we're here to help you succeed.
          </p>
        </motion.div>

        {/* Client Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {clientTypes.map((client, index) => (
            <motion.div
              key={client.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl glass border border-border hover:border-primary/50 transition-all duration-500 text-center"
            >
              {/* Icon */}
              <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${client.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <client.icon className="w-10 h-10 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {client.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {client.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
