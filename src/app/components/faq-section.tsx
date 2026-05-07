import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

const faqs = [
  {
    question: "چگونه می‌توانم درخواست خدمات الکترونیک ثبت کنم؟",
    answer: "برای ثبت درخواست، وارد بخش خدمات شوید، نوع خدمت مورد نظر را انتخاب کنید و فرم مربوطه را تکمیل نمایید. پس از ثبت، کد رهگیری برای پیگیری به شما ارائه می‌شود.",
  },
  {
    question: "چگونه وضعیت درخواست خود را پیگیری کنم؟",
    answer: "با استفاده از کد رهگیری که پس از ثبت درخواست دریافت کرده‌اید، می‌توانید از بخش پیگیری درخواست‌ها وضعیت آن را مشاهده کنید.",
  },
  {
    question: "آیا امکان پرداخت آنلاین عوارض وجود دارد؟",
    answer: "بله، از طریق بخش عوارض نوساز و یا عوارض صنفی می‌توانید مبلغ عوارض را به صورت آنلاین پرداخت کنید. پس از پرداخت، رسید الکترونیکی برای شما ارسال می‌شود.",
  },
  {
    question: "نقشه شهری چگونه استفاده می‌شود؟",
    answer: "نقشه تعاملی شهر امکان مشاهده پلاک‌ها، زمین‌های شهری و اطلاعات جغرافیایی را فراهم می‌کند. می‌توانید با جستجو یا کلیک روی نقشه اطلاعات دقیق‌تر را مشاهده کنید.",
  },
  {
    question: "زمان پاسخگویی به درخواست‌ها چقدر است؟",
    answer: "زمان پاسخگویی بسته به نوع درخواست متفاوت است. معمولاً درخواست‌های عادی تا ۷۲ ساعت و درخواست‌های اولویت‌دار تا ۲۴ ساعت بررسی و پاسخ داده می‌شوند.",
  },
];

export function FAQSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
          سوالات متداول
        </h2>
        <p className="text-muted-foreground">پاسخ سوالات رایج شما</p>
      </div>

      <Accordion.Root type="single" collapsible className="space-y-3">
        {faqs.map((faq, index) => (
          <Accordion.Item
            key={index}
            value={`item-${index}`}
            className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl overflow-hidden"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex items-center justify-between w-full px-6 py-4 text-right hover:bg-accent/5 transition-colors">
                <span className="font-semibold text-card-foreground">{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-primary transition-transform group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
              <div className="px-6 pb-4 text-muted-foreground leading-relaxed">{faq.answer}</div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </motion.section>
  );
}
