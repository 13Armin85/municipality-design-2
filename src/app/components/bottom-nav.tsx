import { Home, FileText, Map, User } from "lucide-react";
import { motion } from "motion/react";

const navItems = [
  { icon: Home, label: "خانه", id: "home" },
  { icon: FileText, label: "خدمات", id: "services" },
  { icon: Map, label: "نقشه", id: "map" },
  { icon: User, label: "پروفایل", id: "profile" },
];

export function BottomNav({ activeSection, onNavigate }: { activeSection: string; onNavigate: (id: string) => void }) {
  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-4 right-4 left-4 md:hidden backdrop-blur-xl bg-card/90 border border-border rounded-2xl px-2 py-3 z-50 shadow-2xl"
      style={{
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all relative"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <Icon className={`w-6 h-6 relative z-10 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-xs relative z-10 ${isActive ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
