import { useState, useRef } from "react";
import { ThemeProvider } from "./components/theme-provider";
import { Sidebar } from "./components/sidebar";
import { Header } from "./components/header";
import { BottomNav } from "./components/bottom-nav";
import { ServiceCard } from "./components/service-card";
import { FAQSection } from "./components/faq-section";
import { MapSection } from "./components/map-section";
import { FormsSection } from "./components/forms-section";
import { ProfileSection } from "./components/profile-section";
import { Announcements } from "./components/announcements";
import { QuickActions } from "./components/quick-actions";
import { RecentActivity } from "./components/recent-activity";
import { Footer } from "./components/footer";
import { LoadingScreen } from "./components/loading-screen";
import { ScrollToTop } from "./components/scroll-to-top";
import { motion } from "motion/react";
import {
  Home,
  FileText,
  Building2,
  ShoppingBag,
  MapPin,
  CreditCard,
  MessageSquare,
  Award,
  Users,
  Clock,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "ثبت درخواست",
    description: "ثبت و پیگیری درخواست‌های مختلف شهری به صورت آنلاین و سریع",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Home,
    title: "املاک من",
    description: "مشاهده و مدیریت املاک ثبت شده و اطلاعات کاداستر",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Building2,
    title: "وضعیت عقب نشینی ملک",
    description: "استعلام وضعیت عقب‌نشینی و ضوابط ساختمانی ملک",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: ShoppingBag,
    title: "عوارض نوساز",
    description: "پرداخت و استعلام عوارض املاک نوساز به صورت آنلاین",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: CreditCard,
    title: "عوارض صنفی",
    description: "پرداخت عوارض مشاغل و واحدهای صنفی",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: MapPin,
    title: "پیگیری درخواست‌ها",
    description: "پیگیری وضعیت درخواست‌های ثبت شده با کد رهگیری",
    color: "from-pink-500 to-rose-500",
  },
];

const stats = [
  { icon: Users, value: "۱۲۰,۰۰۰+", label: "کاربر فعال" },
  { icon: CheckCircle, value: "۵۰,۰۰۰+", label: "درخواست انجام شده" },
  { icon: Clock, value: "۲۴/۷", label: "پشتیبانی آنلاین" },
  { icon: Award, value: "۹۸٪", label: "رضایت کاربران" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const sectionsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    sectionsRef.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ThemeProvider>
      <LoadingScreen />
      <div className="min-h-screen bg-background text-foreground" dir="rtl">
        <Sidebar activeSection={activeSection} onNavigate={scrollToSection} />

        <div className="md:mr-20 lg:mr-64">
          <Header />

          <main className="px-4 lg:px-8 py-8 pb-24 md:pb-8">
            <section
              ref={(el) => (sectionsRef.current["home"] = el)}
              className="min-h-[60vh] flex flex-col justify-center mb-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-4xl mx-auto"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block mb-6"
                >
                  <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/20">
                    <Building2 className="w-10 h-10 text-white" />
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-l from-primary via-accent to-primary bg-clip-text text-transparent"
                >
                  شهرداری مراغه
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed"
                >
                  سامانه یکپارچه خدمات شهروندی، مدیریت املاک و پرداخت عوارض
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap items-center justify-center gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection("services")}
                    className="px-8 py-4 rounded-2xl bg-gradient-to-l from-primary to-accent text-white font-semibold shadow-lg shadow-primary/30"
                  >
                    شروع کنید
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl backdrop-blur-xl bg-card/80 border border-border font-semibold"
                  >
                    راهنمای استفاده
                  </motion.button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16 max-w-5xl mx-auto"
              >
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-6 text-center"
                      style={{
                        backdropFilter: "blur(20px)",
                        WebkitBackdropFilter: "blur(20px)",
                      }}
                    >
                      <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                      <div className="text-2xl lg:text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </section>

            <Announcements />

            <section
              ref={(el) => (sectionsRef.current["services"] = el)}
              className="mb-16 scroll-mt-24"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
                  خدمات شهروندی
                </h2>
                <p className="text-muted-foreground text-lg">دسترسی آسان به تمام خدمات شهری</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <ServiceCard key={index} {...service} index={index} />
                ))}
              </div>
            </section>

            <section ref={(el) => (sectionsRef.current["map"] = el)} className="mb-16 scroll-mt-24">
              <MapSection />
            </section>

            <section className="mb-16">
              <FormsSection />
            </section>

            <RecentActivity />

            <section ref={(el) => (sectionsRef.current["faq"] = el)} className="mb-16 scroll-mt-24">
              <FAQSection />
            </section>

            <section ref={(el) => (sectionsRef.current["profile"] = el)} className="mb-16 scroll-mt-24">
              <ProfileSection />
            </section>

            <section
              ref={(el) => (sectionsRef.current["contact"] = el)}
              className="scroll-mt-24"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl p-8 lg:p-12 text-center"
                style={{
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                }}
              >
                <MessageSquare className="w-16 h-16 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4">پشتیبانی و تماس</h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                  تیم پشتیبانی ما آماده است تا به سوالات و مشکلات شما پاسخ دهد. از طریق روش‌های زیر با ما در ارتباط باشید.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="font-semibold mb-1">تلفن</div>
                    <div className="text-primary" dir="ltr">041-xxxxx</div>
                  </div>
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="font-semibold mb-1">ایمیل</div>
                    <div className="text-primary text-sm">info@maragheh.ir</div>
                  </div>
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="font-semibold mb-1">ساعات کاری</div>
                    <div className="text-primary">۸ صبح - ۴ عصر</div>
                  </div>
                </div>
              </motion.div>
            </section>
          </main>

          <Footer />
        </div>

        <BottomNav activeSection={activeSection} onNavigate={scrollToSection} />
        <QuickActions />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
}
