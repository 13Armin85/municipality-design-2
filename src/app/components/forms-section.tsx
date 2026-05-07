import { FileText, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const formTypes = [
  { id: "property", title: "درخواست پروانه ساختمان", icon: "🏗️" },
  { id: "business", title: "ثبت کسب و کار", icon: "🏪" },
  { id: "complaint", title: "ثبت شکایت", icon: "📝" },
  { id: "service", title: "درخواست خدمات شهری", icon: "🚛" },
];

export function FormsSection() {
  const [selectedForm, setSelectedForm] = useState<string | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
          فرم‌های اداری
        </h2>
        <p className="text-muted-foreground">ثبت درخواست و پیگیری امور</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {formTypes.map((form) => (
          <motion.button
            key={form.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelectedForm(form.id)}
            className={`backdrop-blur-xl border rounded-2xl p-6 text-center transition-all ${
              selectedForm === form.id
                ? "bg-primary/10 border-primary"
                : "bg-card/80 border-border hover:border-primary/50"
            }`}
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <div className="text-4xl mb-3">{form.icon}</div>
            <h3 className="font-semibold text-sm">{form.title}</h3>
          </motion.button>
        ))}
      </div>

      {selectedForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-6 space-y-6"
          style={{
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <FileText className="w-6 h-6 text-primary" />
            <h3 className="font-semibold text-lg">
              {formTypes.find((f) => f.id === selectedForm)?.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 text-foreground">نام و نام خانوادگی</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="نام کامل خود را وارد کنید"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-foreground">کد ملی</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="کد ملی ۱۰ رقمی"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-foreground">شماره تماس</label>
              <input
                type="tel"
                className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="09xxxxxxxxx"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-foreground">ایمیل</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="example@email.com"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-foreground">آدرس</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="آدرس کامل"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-foreground">توضیحات</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="توضیحات و جزئیات درخواست..."
              ></textarea>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedForm(null)}
              className="px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-medium"
            >
              انصراف
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl bg-gradient-to-l from-primary to-accent text-white font-medium flex items-center gap-2"
            >
              <span>ارسال درخواست</span>
              <Send className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.section>
  );
}
