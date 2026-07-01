"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, Send, RotateCcw } from "lucide-react";
import { contactFormSchema, ContactFormValues } from "@/lib/validations/contact";
import { services } from "@/data/services";
import { useLanguage } from "@/lib/i18n/language-provider";

const inputStyle = {
  background: "var(--bg-2)",
  border: "1px solid var(--border)",
  color: "var(--fg)",
  borderRadius: "0.75rem",
  padding: "0.75rem 1rem",
  fontSize: "0.875rem",
  width: "100%",
  outline: "none",
  transition: "border-color 0.2s",
};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-muted">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("Failed");
      setStatus("success"); reset();
    } catch { setStatus("error"); }
  };

  if (status === "success") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-5 rounded-2xl p-12 text-center"
        style={{ border: "1px solid rgba(16,185,129,0.2)", background: "rgba(16,185,129,0.05)" }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
          <CheckCircle2 className="h-14 w-14 text-emerald-500" />
        </motion.div>
        <h3 className="font-heading text-xl font-bold text-theme">{t("success_title")}</h3>
        <p className="text-sm text-muted">{t("success_desc")}</p>
        <button onClick={() => setStatus("idle")}
          className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-theme transition-all hover:scale-105"
          style={{ border: "1px solid var(--border)", background: "var(--bg-2)" }}>
          <RotateCcw className="h-3.5 w-3.5" /> {t("send_another")}
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("label_name")} error={errors.name?.message}>
          <input {...register("name")} type="text" placeholder="Harish Kumar" style={inputStyle} />
        </Field>
        <Field label={t("label_email")} error={errors.email?.message}>
          <input {...register("email")} type="email" placeholder="you@example.com" style={inputStyle} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("label_phone")} error={errors.phone?.message}>
          <input {...register("phone")} type="tel" placeholder="+91 98765 43210" style={inputStyle} />
        </Field>
        <Field label={t("label_service")}>
          <select {...register("service")} style={{ ...inputStyle, background: "var(--bg-2)" }}>
            <option value="">{t("select_service")}</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        </Field>
      </div>
      <Field label={t("label_subject")} error={errors.subject?.message}>
        <input {...register("subject")} type="text" placeholder="New home construction" style={inputStyle} />
      </Field>
      <Field label={t("label_message")} error={errors.message?.message}>
        <textarea {...register("message")} rows={5} placeholder="Tell us about your project…"
          style={{ ...inputStyle, resize: "none" }} />
      </Field>
      {status === "error" && <p className="text-sm text-red-500">Something went wrong. Please try again.</p>}
      <button
  type="submit"
  disabled={isSubmitting}
  className="group inline-flex items-center gap-3 rounded-full border border-amber-500 bg-black px-8 py-4 font-semibold text-amber-400 transition-all duration-300 hover:bg-amber-500 hover:text-black hover:shadow-2xl hover:shadow-amber-500/40 disabled:opacity-60"
>
  {isSubmitting ? (
    <>
      <Loader2 className="h-5 w-5 animate-spin" />
      Sending...
    </>
  ) : (
    <>
      <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      Get Free Quote
    </>
  )}
</button>
    </form>
  );
}
