import { motion } from "framer-motion";
import { Globe, Layout, Brain, MessageSquare } from "lucide-react";
import serviceWebDev from "@/assets/service-web-dev.png";
import serviceWebApp from "@/assets/service-web-app.png";
import serviceAiMl from "@/assets/service-ai-ml.png";
import serviceConsultancy from "@/assets/service-consultancy.png";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "We design and develop modern, responsive websites that establish your online presence and communicate your brand effectively.",
    whoFor: "Startups, small businesses, freelancers, and students building portfolios or project showcases.",
    benefits: [
      "Professional online presence that builds credibility",
      "Mobile-friendly design for maximum reach",
      "SEO-optimized structure for better visibility",
    ],
    image: serviceWebDev,
  },
  {
    icon: Layout,
    title: "Web Applications",
    description: "Custom web applications built with modern frameworks to solve specific business problems and streamline operations.",
    whoFor: "Companies needing internal tools, startups launching SaaS products, and students building capstone projects.",
    benefits: [
      "Automate repetitive tasks and save time",
      "Centralized data management and analytics",
      "Scalable architecture that grows with you",
    ],
    image: serviceWebApp,
  },
  {
    icon: Brain,
    title: "AI / ML Projects",
    description: "Intelligent solutions leveraging machine learning and AI to extract insights, automate decisions, and create smart features.",
    whoFor: "Researchers, data-driven companies, and students working on academic or innovative AI projects.",
    benefits: [
      "Data-driven insights for better decisions",
      "Automation of complex analytical tasks",
      "Competitive edge through innovation",
    ],
    image: serviceAiMl,
  },
  {
    icon: MessageSquare,
    title: "Technical Consultancy",
    description: "Expert guidance on technology choices, system architecture, and implementation strategies tailored to your goals.",
    whoFor: "Non-technical founders, teams planning new projects, and students needing technical mentorship.",
    benefits: [
      "Avoid costly technical mistakes early on",
      "Clear roadmap for project execution",
      "Knowledge transfer and skill building",
    ],
    image: serviceConsultancy,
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

const Services = () => {
  return (
    <section className="py-24 lg:py-32 relative">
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
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From concept to deployment, we provide end-to-end solutions
            that help businesses thrive in the digital landscape.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative rounded-2xl border-gradient bg-card hover:bg-secondary/30 transition-all duration-500 overflow-hidden"
            >
              {/* Service Image */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 -mt-12 relative z-10 shadow-lg">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-gradient transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Who it's for */}
                <div className="mb-4">
                  <span className="text-sm font-semibold text-primary">Who it's for:</span>
                  <p className="text-sm text-muted-foreground mt-1">{service.whoFor}</p>
                </div>

                {/* Benefits */}
                <div>
                  <span className="text-sm font-semibold text-primary">Benefits:</span>
                  <ul className="mt-2 space-y-1">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                style={{ boxShadow: "0 0 60px hsl(var(--primary) / 0.1)" }} 
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
