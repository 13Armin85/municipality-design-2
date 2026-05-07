import { MapPin, ZoomIn, ZoomOut, Layers, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function MapSection() {
  const [mapView, setMapView] = useState<"standard" | "satellite">("standard");

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
          نقشه شهری
        </h2>
        <p className="text-muted-foreground">مشاهده املاک و پلاک‌های شهری</p>
      </div>

      <div className="relative backdrop-blur-xl bg-card/80 border border-border rounded-2xl overflow-hidden h-[500px]"
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-xl bg-background/90 rounded-xl px-4 py-2 border border-border flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="جستجوی آدرس..."
              className="bg-transparent border-none outline-none text-sm w-48"
            />
          </motion.div>
        </div>

        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="backdrop-blur-xl bg-background/90 rounded-xl p-3 border border-border"
          >
            <ZoomIn className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="backdrop-blur-xl bg-background/90 rounded-xl p-3 border border-border"
          >
            <ZoomOut className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMapView(mapView === "standard" ? "satellite" : "standard")}
            className="backdrop-blur-xl bg-background/90 rounded-xl p-3 border border-border"
          >
            <Layers className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="w-full h-full bg-gradient-to-br from-muted/20 to-accent/10 flex items-center justify-center relative">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative z-10"
          >
            <MapPin className="w-16 h-16 text-primary drop-shadow-lg" />
          </motion.div>

          <div className="absolute bottom-4 right-4 backdrop-blur-xl bg-card/90 rounded-xl px-4 py-3 border border-border max-w-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">پلاک انتخاب شده</h4>
                <p className="text-xs text-muted-foreground">منطقه ۲ - خیابان اصلی - پلاک ۱۲۳</p>
                <button className="text-xs text-primary mt-2 font-medium">مشاهده جزئیات</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
