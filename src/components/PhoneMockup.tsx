import { motion } from "framer-motion";
import { Phone, Flame, MapPin, Star, StickyNote, PhoneIncoming, PhoneOff } from "lucide-react";

interface PhoneMockupProps {
  variant?: "incoming-call" | "lead-details" | "app-ui";
}

export const PhoneMockup = ({ variant = "incoming-call" }: PhoneMockupProps) => {
  return (
    <div className="relative">
      {/* Glow effect behind phone */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 blur-3xl scale-150 opacity-50" />
      
      {/* Phone frame */}
      <motion.div
        className="relative w-72 h-[580px] bg-foreground rounded-[3rem] p-3 shadow-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Phone screen */}
        <div className="relative w-full h-full bg-gradient-to-b from-background to-muted rounded-[2.5rem] overflow-hidden">
          {/* Status bar */}
          <div className="flex justify-between items-center px-8 pt-4 pb-2">
            <span className="text-xs font-medium text-foreground">9:41</span>
            <div className="w-24 h-6 bg-foreground rounded-full" /> {/* Notch */}
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 border border-foreground rounded-sm">
                <div className="w-2.5 h-full bg-foreground rounded-sm" />
              </div>
            </div>
          </div>

          {/* Screen content */}
          {variant === "incoming-call" && <IncomingCallScreen />}
          {variant === "lead-details" && <LeadDetailsScreen />}
          {variant === "app-ui" && <AppUIScreen />}
        </div>
      </motion.div>

      {/* Floating overlay card - only for incoming-call variant */}
      {variant === "incoming-call" && (
        <motion.div
          className="absolute -right-4 top-32 z-20"
          initial={{ opacity: 0, x: 50, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
        >
          <CallOverlayCard />
        </motion.div>
      )}
    </div>
  );
};

const IncomingCallScreen = () => (
  <div className="flex flex-col items-center justify-center h-full px-6 pb-20">
    {/* Incoming call indicator */}
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="mb-8"
    >
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
        <Phone className="w-10 h-10 text-primary-foreground" />
      </div>
    </motion.div>

    <p className="text-sm text-muted-foreground mb-2">Incoming Call</p>
    <h3 className="text-2xl font-bold text-foreground mb-1">Sarah Johnson</h3>
    <p className="text-muted-foreground text-sm mb-12">+1 (555) 123-4567</p>

    {/* Call actions */}
    <div className="flex gap-8">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center shadow-lg"
      >
        <PhoneOff className="w-6 h-6 text-destructive-foreground" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
      >
        <PhoneIncoming className="w-6 h-6 text-primary-foreground" />
      </motion.button>
    </div>
  </div>
);

const LeadDetailsScreen = () => (
  <div className="p-6 pt-10">
    <h3 className="text-lg font-semibold mb-4">Lead Details</h3>
    <div className="space-y-3">
      <div className="bg-card/50 rounded-xl p-4">
        <p className="text-sm text-muted-foreground">Name</p>
        <p className="font-medium">Sarah Johnson</p>
      </div>
      <div className="bg-card/50 rounded-xl p-4">
        <p className="text-sm text-muted-foreground">Priority</p>
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="font-medium text-orange-500">Hot Lead</span>
        </div>
      </div>
    </div>
  </div>
);

const AppUIScreen = () => (
  <div className="p-6 pt-10">
    <h3 className="text-lg font-semibold mb-4">Your Leads</h3>
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-card/80 rounded-xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20" />
          <div className="flex-1">
            <p className="font-medium text-sm">Lead {i}</p>
            <p className="text-xs text-muted-foreground">Contact info</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CallOverlayCard = () => (
  <motion.div
    className="w-64 bg-card rounded-2xl shadow-card-hover border border-primary/20 overflow-hidden"
    animate={{ 
      boxShadow: [
        "0 0 20px hsl(262 83% 66% / 0.2)",
        "0 0 40px hsl(262 83% 66% / 0.4)",
        "0 0 20px hsl(262 83% 66% / 0.2)"
      ]
    }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    {/* Header */}
    <div className="bg-gradient-to-r from-primary to-secondary px-4 py-3 flex items-center gap-2">
      <Flame className="w-5 h-5 text-primary-foreground" />
      <span className="font-semibold text-primary-foreground text-sm">Hot Lead Calling</span>
    </div>
    
    {/* Content */}
    <div className="p-4 space-y-3">
      <div>
        <p className="text-xs text-muted-foreground mb-1">Name</p>
        <p className="font-semibold text-foreground">Sarah Johnson</p>
      </div>
      
      <div className="flex gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Source</p>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-primary" />
            <span className="text-sm font-medium">Facebook Ads</span>
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Priority</p>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-orange-500 fill-orange-500" />
            <span className="text-sm font-medium text-orange-500">Hot</span>
          </div>
        </div>
      </div>
      
      <div>
        <p className="text-xs text-muted-foreground mb-1">Notes</p>
        <div className="flex items-start gap-1">
          <StickyNote className="w-3 h-3 text-primary mt-0.5" />
          <span className="text-sm text-foreground/80">Interested in premium plan. Follow up ASAP!</span>
        </div>
      </div>
    </div>
  </motion.div>
);
