import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`MT3 Studios contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:travisj5637@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-96 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        <SectionHeading heading={t("contact.heading")} />

        <form
          onSubmit={handleSubmit}
          className="rounded-[2.5rem] border border-border bg-card p-6 sm:p-8"
        >
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="name"
                placeholder={t("contact.name")}
                className="rounded-2xl border border-input bg-secondary/40 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <input
                required
                type="email"
                name="email"
                placeholder={t("contact.email")}
                className="rounded-2xl border border-input bg-secondary/40 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <textarea
              required
              name="message"
              rows={5}
              placeholder={t("contact.message")}
              className="rounded-2xl border border-input bg-secondary/40 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-[0_0_32px_-8px_rgba(34,211,238,0.8)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_44px_-6px_rgba(34,211,238,0.9)]"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> {t("contact.sent")}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> {t("contact.send")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}