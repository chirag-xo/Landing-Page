import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Star, Crown, Rocket } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for small businesses getting started with AI marketing",
    icon: Star,
    popular: false,
    features: [
      "AI Content Generation (50/month)",
      "Basic Analytics Dashboard",
      "Email Marketing Automation",
      "Social Media Scheduler",
      "Community Support",
      "2 Brand Voices"
    ],
    limitations: [
      "Limited to 1,000 contacts",
      "Basic templates only",
      "Email support only"
    ]
  },
  {
    name: "Professional",
    price: "$49",
    period: "per month",
    description: "Advanced AI tools for growing businesses and marketing teams",
    icon: Rocket,
    popular: true,
    features: [
      "Unlimited AI Content Generation",
      "Advanced Predictive Analytics",
      "Multi-channel Campaign Management",
      "A/B Testing & Optimization",
      "Custom Brand Training",
      "Priority Support",
      "Unlimited Brand Voices",
      "Advanced Automation Workflows",
      "ROI Tracking & Attribution",
      "Team Collaboration Tools"
    ],
    limitations: []
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "Enterprise-grade solutions with dedicated support and custom integrations",
    icon: Crown,
    popular: false,
    features: [
      "Everything in Professional",
      "Custom AI Model Training",
      "White-label Solutions",
      "Dedicated Account Manager",
      "Custom Integrations",
      "Advanced Security & Compliance",
      "SLA Guarantees",
      "On-premise Deployment",
      "Custom Reporting",
      "24/7 Phone Support"
    ],
    limitations: []
  }
];

const Pricing = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-background via-primary/5 to-accent/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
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
            <Crown className="w-4 h-4 text-accent" />
            <span>Simple Pricing</span>
          </motion.div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Choose Your </span>
            <span className="text-gradient">Success Plan</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Start free and scale as you grow. Every plan includes our core AI features 
            with no hidden fees or surprise charges.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`relative group ${plan.popular ? 'md:scale-105' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1 
              }}
              whileHover={{ y: -5 }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-semibold shadow-glow">
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`
                glass-card p-8 rounded-2xl h-full 
                ${plan.popular 
                  ? 'border-primary/50 shadow-glow hover:shadow-xl' 
                  : 'hover:shadow-glass'
                } 
                transition-all duration-300
              `}>
                {/* Plan header */}
                <div className="text-center mb-8">
                  <div className={`
                    w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center
                    ${plan.popular 
                      ? 'bg-gradient-primary' 
                      : 'bg-secondary'
                    }
                  `}>
                    <plan.icon className={`w-8 h-8 ${plan.popular ? 'text-white' : 'text-foreground'}`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2 text-foreground">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    {plan.price !== "Free" && plan.price !== "Custom" && (
                      <span className="text-muted-foreground">/{plan.period}</span>
                    )}
                    {plan.price === "Custom" && (
                      <span className="text-muted-foreground"> {plan.period}</span>
                    )}
                    {plan.price === "Free" && (
                      <span className="text-muted-foreground"> {plan.period}</span>
                    )}
                  </div>

                  <Button 
                    variant={plan.popular ? "hero" : "outline"} 
                    className="w-full"
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </Button>
                </div>

                {/* Features list */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground mb-4">What's included:</h4>
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations.length > 0 && (
                    <>
                      <div className="border-t border-border pt-4 mt-6">
                        <h5 className="font-medium text-muted-foreground mb-3 text-sm">Limitations:</h5>
                        {plan.limitations.map((limitation) => (
                          <div key={limitation} className="flex items-start gap-3 mb-2">
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground text-sm">{limitation}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Money back guarantee */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="glass-card p-6 rounded-xl max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-accent" />
              </div>
              <span className="font-semibold text-foreground">30-Day Money-Back Guarantee</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Try ADmyBRAND AI Suite risk-free. If you're not completely satisfied, 
              we'll refund your money within 30 days, no questions asked.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;