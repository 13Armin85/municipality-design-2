import { motion } from "motion/react";
import { Megaphone, AlertCircle, Info } from "lucide-react";

const announcements = [
  {
    type: "important",
    icon: AlertCircle,
    title: "اطلاعیه مهم",
    message: "مهلت پرداخت عوارض نوساز تا پایان خرداد ماه تمدید شد.",
    color: "from-red-500 to-orange-500",
  },
  {
    type: "info",
    icon: Info,
    title: "اطلاعیه عمومی",
    message: "امکان دریافت مجوز ساختمانی به صورت آنلاین فراهم شد.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    type: "news",
    icon: Megaphone,
    title: "خبر",
    message: "سامانه جدید پیگیری درخواست‌ها راه‌اندازی شد.",
    color: "from-purple-500 to-pink-500",
  },
];

export function Announcements() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
          اخبار و اطلاعیه‌ها
        </h2>
        <p className="text-muted-foreground">آخرین اخبار و اطلاعات مهم شهرداری</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {announcements.map((announcement, index) => {
          const Icon = announcement.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-6 cursor-pointer relative overflow-hidden group"
              style={{
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l opacity-50 group-hover:opacity-100 transition-opacity"
                style={{
                  backgroundImage: `linear-gradient(to left, var(--tw-gradient-stops))`,
                }}
                className={`bg-gradient-to-l ${announcement.color}`}
              ></div>

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${announcement.color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="font-semibold text-lg mb-2">{announcement.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{announcement.message}</p>

              <div className="mt-4 text-xs text-muted-foreground">۲ روز پیش</div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
