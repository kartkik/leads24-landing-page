import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Building2, Briefcase, Store, Phone } from "lucide-react";

const useCases = [
  { icon: Users, title: "Sales Teams", description: "Track and prioritize leads across your team" },
  { icon: Building2, title: "Real Estate Agents", description: "Know which property inquiry is calling" },
  { icon: Briefcase, title: "Freelancers", description: "Manage clients and prospects professionally" },
  { icon: Store, title: "Small Business Owners", description: "Never miss a potential customer" },
  { icon: Phone, title: "Call-Heavy Businesses", description: "Handle high call volumes with context" },
];

export const UseCases = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built For{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Professionals
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Whether you're a solo freelancer or leading a sales team, Leads24 adapts to your workflow.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="bg-card rounded-2xl px-6 py-4 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <useCase.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{useCase.title}</h4>
                <p className="text-xs text-muted-foreground">{useCase.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
