import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Target, Eye, Lightbulb, Shield, Heart, Zap } from "lucide-react";
import aboutTeam from "@/assets/about-team.png";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace cutting-edge technologies to deliver forward-thinking solutions.",
  },
  {
    icon: Shield,
    title: "Quality",
    description: "Every line of code is crafted with precision and tested for excellence.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Your success is our success. We prioritize your needs above all else.",
  },
  {
    icon: Zap,
    title: "Efficiency",
    description: "We deliver results fast without compromising on quality or standards.",
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About DevXFive - Our Mission, Vision & Values</title>
        <meta 
          name="description" 
          content="Learn about DevXFive's mission to empower businesses with innovative technology solutions. Discover our values, vision, and commitment to excellence." 
        />
        <link rel="canonical" href="https://devxfive.com/about" />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[120px]" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                About Us
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                We Build <span className="text-gradient">Digital Excellence</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                DevXFive is a technology startup dedicated to transforming ideas into 
                powerful digital solutions that drive growth and innovation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  The Problem <span className="text-gradient">We Solve</span>
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    In today's fast-paced digital world, many startups, students, and businesses 
                    struggle to find reliable technology partners who understand their unique needs 
                    and can deliver quality solutions on time and within budget.
                  </p>
                  <p>
                    DevXFive bridges this gap by providing comprehensive technology services – 
                    from stunning websites and powerful web applications to cutting-edge AI/ML 
                    solutions and expert technical consultancy.
                  </p>
                  <p>
                    We believe that great technology should be accessible to everyone. That's why 
                    we work with clients of all sizes, treating each project with the same level 
                    of dedication and professionalism.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden border-gradient">
                  <img 
                    src={aboutTeam} 
                    alt="DevXFive Team Collaboration"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 lg:py-28 bg-card/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-8 lg:p-10 rounded-2xl border-gradient bg-card"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower startups, students, and companies with innovative, scalable, and 
                  high-quality technology solutions that transform their ideas into reality and 
                  drive meaningful business outcomes.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-8 lg:p-10 rounded-2xl border-gradient bg-card"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become the go-to technology partner for innovators worldwide, known for 
                  delivering exceptional digital experiences that set new standards in quality, 
                  creativity, and customer satisfaction.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Our Values
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
                What <span className="text-gradient">Drives Us</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl glass border border-border hover:border-primary/30 transition-all duration-300 text-center group"
                >
                  <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Types */}
        <section className="py-20 lg:py-28 bg-card/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                What We Handle
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8">
                Types of <span className="text-gradient">Projects</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  "E-commerce Platforms",
                  "SaaS Applications",
                  "AI Chatbots",
                  "Data Analytics",
                  "Mobile-First Websites",
                  "API Integrations",
                  "Machine Learning Models",
                  "Technical Audits",
                ].map((project, index) => (
                  <motion.div
                    key={project}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="p-4 rounded-xl glass border border-border text-sm font-medium text-foreground"
                  >
                    {project}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
