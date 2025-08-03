import { motion } from "framer-motion";
import { 
  Brain, 
  BarChart3, 
  Target, 
  Zap, 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Shield 
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Content Generation",
    description: "Create compelling copy, social media posts, and ad content with our advanced AI that understands your brand voice."
  },
  {
    icon: Target,
    title: "Smart Audience Targeting",
    description: "Leverage machine learning to identify and target your ideal customers with precision across all channels."
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "Get actionable insights and forecast trends to make data-driven marketing decisions that deliver results."
  },
  {
    icon: Zap,
    title: "Marketing Automation",
    description: "Automate your entire marketing funnel with intelligent workflows that adapt based on customer behavior."
  },
  {
    icon: Users,
    title: "Customer Journey Mapping",
    description: "Visualize and optimize every touchpoint in your customer's journey for maximum conversion rates."
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Campaigns",
    description: "Orchestrate seamless campaigns across email, social media, SMS, and web with unified messaging."
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description: "Continuously improve campaign performance with AI-powered A/B testing and real-time optimizations."
  },
  {
    icon: Shield,
    title: "Brand Safety & Compliance",
    description: "Ensure all content meets brand guidelines and regulatory requirements with automated compliance checks."
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Zap className="w-4 h-4 text-accent" />
            <span>Powerful Features</span>
          </motion.div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Everything You Need to </span>
            <span className="text-gradient">Dominate Marketing</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our comprehensive AI-powered suite provides all the tools you need to create, 
            optimize, and scale your marketing efforts with unprecedented efficiency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ y: -5 }}
            >
              <div className="glass-card p-8 rounded-2xl h-full hover:shadow-glow transition-all duration-300">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Glow effect */}
                  <div className="absolute -inset-2 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-gradient transition-all duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover indicator */}
                <div className="absolute bottom-4 right-4 w-2 h-2 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Ready to Experience the Future of Marketing?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of businesses already using AI to transform their marketing results.
            </p>
            <motion.button
              className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-glow transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Free Trial
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;