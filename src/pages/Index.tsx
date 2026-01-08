import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Clients from "@/components/home/Clients";
import WhyUs from "@/components/home/WhyUs";
import CTA from "@/components/home/CTA";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>DevXFive - Web Development, AI Solutions & Technical Consultancy</title>
        <meta 
          name="description" 
          content="DevXFive builds cutting-edge websites, web applications, and AI/ML solutions for startups, students, and companies. Transform your ideas into digital reality." 
        />
        <meta name="keywords" content="web development, AI solutions, ML projects, technical consultancy, startup development" />
        <link rel="canonical" href="https://devxfive.com" />
      </Helmet>
      
      <Layout>
        <Hero />
        <Services />
        <Clients />
        <WhyUs />
        <CTA />
      </Layout>
    </>
  );
};

export default Index;
