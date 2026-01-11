import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { PLAY_STORE_URL } from "@/lib/constants";

const plans = [
  {
    name: "Monthly",
    price: "199",
    period: "/month",
    description: "Perfect for trying out Leads24",
    features: [
      "Unlimited lead tracking",
      "Call overlay notifications",
      "Priority tagging",
      "Custom notes",
      "Analytics dashboard",
    ],
    popular: false,
  },
  {
    name: "6 Months",
    price: "1,099",
    period: "/6 months",
    description: "Best value for growing teams",
    features: [
      "Unlimited lead tracking",
      "Call overlay notifications",
      "Priority tagging",
      "Custom notes",
      "Analytics dashboard",
    ],
    popular: true,
    savings: "Save ₹95",
  },
  {
    name: "Yearly",
    price: "2,200",
    period: "/year",
    description: "Maximum savings for power users",
    features: [
      "Unlimited lead tracking",
      "Call overlay notifications",
      "Priority tagging",
      "Custom notes",
      "Analytics dashboard",
    ],
    popular: false,
    savings: "Save ₹188",
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative bg-card rounded-2xl p-8 shadow-lg border ${plan.popular
                ? "border-primary shadow-primary/20 scale-105"
                : "border-border"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {plan.savings && (
                <div className="absolute top-4 right-4">
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                    {plan.savings}
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-bold text-foreground">₹</span>
                  <span className="text-5xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${plan.popular
                  ? ""
                  : "bg-foreground/10 text-foreground hover:bg-foreground/20"
                  }`}
                variant={plan.popular ? "default" : "ghost"}
                asChild
              >
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                  Get Started
                </a>
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground text-sm mt-12"
        >
          All prices are in Indian Rupees (₹). Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
};
