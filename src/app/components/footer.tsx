import { motion } from "motion/react";
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const socialLinks = [
  { icon: Instagram, label: "اینستاگرام", color: "hover:text-pink-500" },
  { icon: Twitter, label: "توییتر", color: "hover:text-blue-400" },
  { icon: Facebook, label: "فیسبوک", color: "hover:text-blue-600" },
  { icon: Linkedin, label: "لینکدین", color: "hover:text-blue-700" },
];

const footerLinks = {
  services: [
    "ثبت درخواست",
    "املاک من",
    "عوارض نوساز",
    "عوارض صنفی",
  ],
  support: [
    "راهنمای استفاده",
    "سوالات متداول",
    "تماس با ما",
    "پشتیبانی",
  ],
  about: [
    "درباره ما",
    "قوانین و مقررات",
    "حریم خصوصی",
    "شرایط استفاده",
  ],
};

export function Footer() {
  return (
    <footer className="backdrop-blur-xl bg-card/60 border-t border-border mt-16"
      style={{
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">شهرداری</h3>
                <p className="text-xs text-muted-foreground">مراغه</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              سامانه یکپارچه خدمات شهری برای ارائه بهترین خدمات به شهروندان عزیز
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-9 h-9 rounded-xl bg-secondary flex items-center justify-center transition-colors ${social.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">خدمات</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">پشتیبانی</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">تماس با ما</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground" dir="ltr">041-xxxxx</p>
                  <p className="text-xs text-muted-foreground">شنبه تا چهارشنبه</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">info@maragheh.ir</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  آذربایجان شرقی، مراغه، میدان اصلی
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-right">
              © ۱۴۰۳ شهرداری مراغه. تمامی حقوق محفوظ است.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                قوانین و مقررات
              </a>
              <span className="text-muted-foreground">•</span>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                حریم خصوصی
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
