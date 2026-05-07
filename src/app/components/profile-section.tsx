import { User, Mail, Phone, MapPin, Calendar, Edit2, Bell, Shield, LogOut } from "lucide-react";
import { motion } from "motion/react";

const profileSettings = [
  { icon: Bell, label: "اعلان‌ها", description: "مدیریت اعلان‌های سیستم" },
  { icon: Shield, label: "حریم خصوصی", description: "تنظیمات امنیتی و حریم خصوصی" },
  { icon: Edit2, label: "ویرایش پروفایل", description: "ویرایش اطلاعات شخصی" },
];

export function ProfileSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
          پروفایل کاربری
        </h2>
        <p className="text-muted-foreground">مدیریت اطلاعات و تنظیمات حساب</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div
            className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-6 text-center"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center cursor-pointer"
            >
              <User className="w-12 h-12 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold mb-1">کاربر نمونه</h3>
            <p className="text-sm text-muted-foreground mb-4">شهروند مراغه</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2.5 rounded-xl bg-primary/10 text-primary font-medium flex items-center justify-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              <span>ویرایش تصویر</span>
            </motion.button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div
            className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-6"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              اطلاعات شخصی
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-background/50 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">ایمیل</span>
                </div>
                <p className="font-medium">user@example.com</p>
              </div>
              <div className="p-4 rounded-xl bg-background/50 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">شماره تماس</span>
                </div>
                <p className="font-medium" dir="ltr">0912 345 6789</p>
              </div>
              <div className="p-4 rounded-xl bg-background/50 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">تاریخ عضویت</span>
                </div>
                <p className="font-medium">۱ فروردین ۱۴۰۳</p>
              </div>
              <div className="p-4 rounded-xl bg-background/50 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">آدرس</span>
                </div>
                <p className="font-medium">مراغه، خیابان اصلی</p>
              </div>
            </div>
          </div>

          <div
            className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-6"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <h3 className="font-semibold text-lg mb-4">تنظیمات</h3>
            <div className="space-y-3">
              {profileSettings.map((setting, index) => {
                const Icon = setting.icon;
                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.01, x: -5 }}
                    className="w-full flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border hover:border-primary/50 transition-all text-right"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium mb-0.5">{setting.label}</div>
                      <div className="text-sm text-muted-foreground">{setting.description}</div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="w-full p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive font-medium flex items-center justify-center gap-2 hover:bg-destructive/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>خروج از حساب کاربری</span>
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
