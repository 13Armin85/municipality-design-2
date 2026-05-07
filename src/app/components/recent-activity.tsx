import { motion } from "motion/react";
import { FileText, CheckCircle, Clock, XCircle } from "lucide-react";

const activities = [
  {
    id: "1",
    title: "درخواست پروانه ساختمان",
    status: "completed",
    date: "۲ روز پیش",
    code: "REQ-1234",
  },
  {
    id: "2",
    title: "پرداخت عوارض نوساز",
    status: "pending",
    date: "۵ روز پیش",
    code: "PAY-5678",
  },
  {
    id: "3",
    title: "استعلام عقب‌نشینی",
    status: "processing",
    date: "۱ هفته پیش",
    code: "INQ-9012",
  },
  {
    id: "4",
    title: "ثبت شکایت",
    status: "rejected",
    date: "۲ هفته پیش",
    code: "CMP-3456",
  },
];

const statusConfig = {
  completed: {
    icon: CheckCircle,
    label: "تکمیل شده",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  pending: {
    icon: Clock,
    label: "در انتظار",
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  processing: {
    icon: FileText,
    label: "در حال بررسی",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  rejected: {
    icon: XCircle,
    label: "رد شده",
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
};

export function RecentActivity() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
          فعالیت‌های اخیر
        </h2>
        <p className="text-muted-foreground">آخرین درخواست‌ها و تراکنش‌های شما</p>
      </div>

      <div
        className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl overflow-hidden"
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div className="divide-y divide-border">
          {activities.map((activity, index) => {
            const config = statusConfig[activity.status as keyof typeof statusConfig];
            const Icon = config.icon;

            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.03)" }}
                className="p-4 lg:p-6 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-6 h-6 ${config.color}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1 truncate">{activity.title}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-muted-foreground">{activity.date}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs font-mono text-muted-foreground">{activity.code}</span>
                    </div>
                  </div>

                  <div className={`px-3 py-1.5 rounded-lg ${config.bg} shrink-0`}>
                    <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="p-4 border-t border-border text-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-primary font-medium text-sm hover:underline"
          >
            مشاهده همه فعالیت‌ها
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
