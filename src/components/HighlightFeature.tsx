import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, User, MapPin, Star, StickyNote, Zap } from "lucide-react";

export const HighlightFeature = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Flame className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">Core Feature</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            🔥 Hot Lead Calling —{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Instantly Recognized
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            When a lead saved inside Leads24 calls you, an overlay popup appears on your screen 
            showing all the context you need — before you even answer.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Phone with overlay visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <FeaturePhoneMockup />
          </motion.div>

          {/* Feature details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <FeatureCard
              icon={User}
              title="Lead Name"
              description="See exactly who's calling before you pick up — no more guessing games."
              delay={0.5}
              isInView={isInView}
            />
            <FeatureCard
              icon={MapPin}
              title="Lead Source"
              description="Know where this lead came from — Facebook Ads, website form, referral, and more."
              delay={0.6}
              isInView={isInView}
            />
            <FeatureCard
              icon={Star}
              title="Lead Priority"
              description="Hot, Warm, or Cold? Answer high-value leads with the right energy."
              delay={0.7}
              isInView={isInView}
            />
            <FeatureCard
              icon={StickyNote}
              title="Custom Notes"
              description="Your personal notes pop up instantly — never forget important context."
              delay={0.8}
              isInView={isInView}
            />
          </motion.div>
        </div>

        {/* Key point callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 rounded-2xl p-8 border border-primary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">The Magic Moment</h4>
                <p className="text-muted-foreground">
                  The overlay appears <span className="font-semibold text-foreground">during the incoming call</span>, 
                  so you know this is a high-value lead before answering. 
                  Walk into every call prepared and confident.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  delay: number;
  isInView: boolean;
}

const FeatureCard = ({ icon: Icon, title, description, delay, isInView }: FeatureCardProps) => (
  <motion.div
    initial={{ opacity: 0, x: 30 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.5, delay }}
    className="flex gap-4 p-4 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 group"
  >
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <div>
      <h4 className="font-semibold text-foreground mb-1">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </motion.div>
);

const FeaturePhoneMockup = () => (
  <div className="relative">
    {/* Glow */}
    <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-secondary/40 blur-[100px] scale-150" />
    
    {/* Phone */}
    <motion.div
      className="relative w-64 h-[520px] bg-foreground rounded-[2.5rem] p-2.5 shadow-2xl"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="w-full h-full bg-gradient-to-b from-gray-900 to-gray-800 rounded-[2rem] overflow-hidden relative">
        {/* Incoming call UI */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-4"
          >
            <Flame className="w-8 h-8 text-white" />
          </motion.div>
          <p className="text-white/60 text-xs mb-1">Incoming Call</p>
          <p className="text-white font-semibold text-lg">Sarah Johnson</p>
          <p className="text-white/40 text-sm">+1 (555) 123-4567</p>
        </div>
      </div>
    </motion.div>

    {/* Floating overlay */}
    <motion.div
      className="absolute -right-8 top-16 w-56"
      initial={{ opacity: 0, scale: 0.8, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
    >
      <motion.div
        className="bg-card rounded-xl shadow-2xl border-2 border-primary/30 overflow-hidden"
        animate={{ 
          boxShadow: [
            "0 0 30px hsl(262 83% 66% / 0.3)",
            "0 0 60px hsl(262 83% 66% / 0.5)",
            "0 0 30px hsl(262 83% 66% / 0.3)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="bg-gradient-to-r from-primary to-secondary px-3 py-2 flex items-center gap-2">
          <Flame className="w-4 h-4 text-white" />
          <span className="text-white font-semibold text-xs">🔥 Hot Lead Calling</span>
        </div>
        <div className="p-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground text-xs">Name</span>
            <span className="font-medium text-xs">Sarah Johnson</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-xs">Source</span>
            <span className="font-medium text-xs">Facebook Ads</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-xs">Priority</span>
            <span className="font-medium text-xs text-orange-500">🔥 Hot</span>
          </div>
          <div className="pt-1 border-t border-border">
            <span className="text-muted-foreground text-xs block mb-1">Notes</span>
            <span className="text-xs">Premium plan interest ⭐</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  </div>
);
