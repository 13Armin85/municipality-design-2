import { Home, FileText, Map, HelpCircle, User, Phone, Settings } from "lucide-react";
import { motion } from "motion/react";

const menuItems = [
  { icon: Home, label: "خانه", id: "home" },
  { icon: FileText, label: "خدمات", id: "services" },
  { icon: Map, label: "نقشه", id: "map" },
  { icon: HelpCircle, label: "راهنما", id: "faq" },
  { icon: User, label: "پروفایل", id: "profile" },
  { icon: Phone, label: "تماس", id: "contact" },
];

export function Sidebar({ activeSection, onNavigate }: { activeSection: string; onNavigate: (id: string) => void }) {
  return (
    <motion.aside
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed right-0 top-0 h-screen w-20 lg:w-64 backdrop-blur-xl bg-sidebar/80 border-l border-sidebar-border z-40 hidden md:flex flex-col"
      style={{
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div className="hidden lg:block">
            <h2 className="font-semibold text-sidebar-foreground">شهرداری</h2>
            <p className="text-xs text-muted-foreground">پنل خدمات</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden lg:block">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="hidden lg:block p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
          <p className="text-sm text-foreground/80">نسخه 2.0</p>
          <p className="text-xs text-muted-foreground mt-1">آخرین بروزرسانی</p>
        </div>
        <div className="lg:hidden flex justify-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <span className="text-xs font-semibold text-primary">2.0</span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
