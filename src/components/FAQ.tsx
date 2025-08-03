import { motion } from "framer-motion";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How does ADmyBRAND AI Suite's content generation work?",
    answer: "Our AI uses advanced natural language processing and machine learning models trained on billions of marketing examples. You provide your brand guidelines, target audience, and campaign goals, and our AI generates content that matches your brand voice and resonates with your audience. The system learns from your feedback to continuously improve output quality."
  },
  {
    question: "Can I integrate ADmyBRAND with my existing marketing tools?",
    answer: "Absolutely! We offer native integrations with 200+ popular marketing tools including HubSpot, Salesforce, Mailchimp, Google Ads, Facebook Ads, Slack, and more. Our API also allows custom integrations with any system. Most integrations can be set up in under 5 minutes with no technical knowledge required."
  },
  {
    question: "How accurate are the predictive analytics?",
    answer: "Our predictive models achieve 85-92% accuracy across different marketing metrics. The accuracy improves over time as the AI learns from your specific data patterns. We use ensemble methods combining multiple algorithms and continuously validate predictions against real outcomes to maintain high accuracy."
  },
  {
    question: "Is my data secure and private?",
    answer: "Yes, security is our top priority. We use enterprise-grade encryption (AES-256), maintain SOC 2 Type II compliance, and follow GDPR and CCPA regulations. Your data is never shared with third parties or used to train models for other customers. We also offer on-premise deployment for enterprise customers with strict security requirements."
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer comprehensive support including 24/7 chat support, extensive documentation, video tutorials, and webinar training sessions. Professional and Enterprise customers get priority support with guaranteed response times. Enterprise customers also receive a dedicated customer success manager and phone support."
  },
  {
    question: "Can I customize the AI to match my brand voice?",
    answer: "Yes! Our brand voice training feature allows you to upload existing content samples, brand guidelines, and style preferences. The AI analyzes your unique tone, style, and messaging patterns to generate content that sounds authentically like your brand. You can train multiple brand voices for different products or audience segments."
  },
  {
    question: "How quickly can I see results?",
    answer: "Most customers see initial improvements within the first week of implementation. Significant results typically appear within 30-60 days as the AI learns your patterns and optimizes campaigns. Our customer success team helps accelerate your time-to-value with onboarding and best practice guidance."
  },
  {
    question: "What if I need to cancel my subscription?",
    answer: "You can cancel anytime with no cancellation fees. We offer a 30-day money-back guarantee if you're not satisfied. After cancellation, you'll retain access to your account until the end of your billing period, and you can export all your data and campaign history."
  }
];

const FAQ = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-background to-primary/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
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
            <HelpCircle className="w-4 h-4 text-accent" />
            <span>Frequently Asked Questions</span>
          </motion.div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Got </span>
            <span className="text-gradient">Questions?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground leading-relaxed">
            Find answers to the most common questions about ADmyBRAND AI Suite. 
            Can't find what you're looking for? Contact our support team.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="glass-card rounded-2xl overflow-hidden">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <AccordionItem 
                    value={`item-${index}`} 
                    className="border-border/50 hover:bg-white/5 transition-colors duration-200"
                  >
                    <AccordionTrigger className="px-8 py-6 text-left hover:no-underline group">
                      <span className="text-foreground font-semibold group-hover:text-gradient transition-all duration-200">
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-8 pb-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our team is here to help you get the most out of ADmyBRAND AI Suite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Support
              </motion.button>
              <motion.button
                className="glass-card text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;