import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Send, CheckCircle, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const contactSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address").max(255),
  phone: z.string().min(10, "Please enter a valid phone number").max(20),
  countryCode: z.string().min(1, "Please select a country code"),
  projectType: z.string().min(1, "Please select a project type"),
  customerType: z.string().min(1, "Please select a customer type"),
  description: z.string().min(20, "Please provide more details (at least 20 characters)").max(1000),
});

type ContactFormData = z.infer<typeof contactSchema>;

const countryCodes = [
  { code: "+1", country: "US/CA" },
  { code: "+44", country: "UK" },
  { code: "+91", country: "IN" },
  { code: "+49", country: "DE" },
  { code: "+33", country: "FR" },
  { code: "+86", country: "CN" },
  { code: "+81", country: "JP" },
  { code: "+61", country: "AU" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "SG" },
];

const projectTypes = [
  "Website",
  "Web Application",
  "AI / ML Project",
  "Consultancy",
  "Other",
];

const customerTypes = ["Student", "Startup", "Company"];


const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      countryCode: "+1",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const { data: response, error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          fullName: data.fullName,
          email: data.email,
          countryCode: data.countryCode,
          phone: data.phone,
          projectType: data.projectType,
          customerType: data.customerType,
          description: data.description,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!response?.success) {
        throw new Error(response?.error || "Failed to send email");
      }
      
      setIsSubmitted(true);
      toast.success("Message sent successfully! We'll get back to you soon.");
      reset();
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact DevXFive - Start Your Project Today</title>
        <meta 
          name="description" 
          content="Get in touch with DevXFive to discuss your web development, AI, or consultancy project. Fill out our contact form and we'll respond within 24 hours." 
        />
        <link rel="canonical" href="https://devxfive.com/contact" />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/15 rounded-full blur-[120px]" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Get In Touch
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                Let's Start Your <span className="text-gradient">Project</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Have a project in mind? We'd love to hear about it. 
                Send us a message and we'll respond within 24 hours.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto w-full"
              >
                {isSubmitted ? (
                  <div className="p-8 lg:p-12 rounded-2xl border-gradient bg-card text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-muted-foreground mb-8">
                      Thank you for reaching out. Our team will review your message 
                      and get back to you within 24 hours.
                    </p>
                    <Button
                      variant="hero"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="p-8 lg:p-10 rounded-2xl border-gradient bg-card space-y-6"
                  >
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Send us a message
                    </h3>

                    {/* Full Name */}
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        placeholder="John Doe"
                        {...register("fullName")}
                        className={errors.fullName ? "border-destructive" : ""}
                      />
                      {errors.fullName && (
                        <p className="text-sm text-destructive">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        {...register("email")}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Phone with Country Code */}
                    <div className="space-y-2">
                      <Label>Phone Number *</Label>
                      <div className="flex gap-2">
                        <Select
                          value={watch("countryCode")}
                          onValueChange={(value) => setValue("countryCode", value)}
                        >
                          <SelectTrigger className="w-28">
                            <SelectValue placeholder="Code" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-border">
                            {countryCodes.map((cc) => (
                              <SelectItem key={cc.code} value={cc.code}>
                                {cc.code} ({cc.country})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          placeholder="123 456 7890"
                          {...register("phone")}
                          className={`flex-1 ${errors.phone ? "border-destructive" : ""}`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-sm text-destructive">{errors.phone.message}</p>
                      )}
                    </div>

                    {/* Project Type & Customer Type */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Project Type *</Label>
                        <Select
                          value={watch("projectType")}
                          onValueChange={(value) => setValue("projectType", value)}
                        >
                          <SelectTrigger className={errors.projectType ? "border-destructive" : ""}>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-border">
                            {projectTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.projectType && (
                          <p className="text-sm text-destructive">{errors.projectType.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label>You are a... *</Label>
                        <Select
                          value={watch("customerType")}
                          onValueChange={(value) => setValue("customerType", value)}
                        >
                          <SelectTrigger className={errors.customerType ? "border-destructive" : ""}>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-border">
                            {customerTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.customerType && (
                          <p className="text-sm text-destructive">{errors.customerType.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Project Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description">Project Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                        rows={5}
                        {...register("description")}
                        className={errors.description ? "border-destructive" : ""}
                      />
                      {errors.description && (
                        <p className="text-sm text-destructive">{errors.description.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="hero"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col justify-center"
              >
                <div className="p-8 lg:p-10 rounded-2xl border-gradient bg-card">
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    Contact Information
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Email Us</p>
                        <a 
                          href="mailto:devxfive@gmail.com" 
                          className="text-foreground font-medium hover:text-primary transition-colors"
                        >
                          devxfive@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-border">
                    <p className="text-muted-foreground text-sm">
                      We typically respond within 24 hours. For urgent inquiries, 
                      please mention it in your message.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
