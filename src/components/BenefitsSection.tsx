import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Clock, TrendingUp, Brain } from "lucide-react";

const benefits = [
  {
    icon: Rocket,
    title: "Never Miss High-Value Leads",
    description: "Instantly identify your most important callers and prioritize accordingly.",
  },
  {
    icon: Clock,
    title: "Save Time During Calls",
    description: "No more scrambling to find notes — everything you need appears automatically.",
  },
  {
    icon: TrendingUp,
    title: "Increase Conversion Rate",
    description: "Personalized conversations from the first second lead to more closed deals.",
  },
  {
    icon: Brain,
    title: "Know The Caller Beforehand",
    description: "Walk into every call prepared with full context and history.",
  },
];

export const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Sales Teams{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Love
            </span>{" "}
            Leads24
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Real benefits that impact your bottom line.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-gradient-to-br from-primary/5 via-card to-secondary/5 rounded-2xl p-6 border border-primary/10 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 shadow-button group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
