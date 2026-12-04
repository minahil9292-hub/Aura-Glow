"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { submitAppointment, type AppointmentData } from "@/lib/appointments";

type Field = keyof AppointmentData | "honeypot";
type Errors = Partial<Record<Field, string>>;

const EMPTY: AppointmentData = {
  name: "",
  phone: "",
  email: "",
  treatment: "",
  date: "",
  message: "",
};

const todayISO = () => new Date().toISOString().split("T")[0];

function validateField(field: Field, data: AppointmentData, today: string): string | undefined {
  switch (field) {
    case "name":
      if (data.name.trim().length < 2) return "Please enter your full name (min 2 characters).";
      return;
    case "phone": {
      const digits = data.phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) return "Enter a valid phone number (7-15 digits).";
      return;
    }
    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Enter a valid email address.";
      return;
    case "treatment":
      if (!data.treatment) return "Please select a treatment.";
      return;
    case "date":
      if (!data.date) return "Please choose a preferred date.";
      if (today && data.date < today) return "Please choose today or a future date.";
      return;
    case "message":
      if (data.message.length > 500) return "Message must be 500 characters or fewer.";
      return;
    default:
      return;
  }
}

export default function AppointmentForm({ defaultTreatment = "" }: { defaultTreatment?: string }) {
  const [data, setData] = useState<AppointmentData>({ ...EMPTY, treatment: defaultTreatment });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [today, setToday] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const id = setTimeout(() => setToday(todayISO()), 0);
    return () => clearTimeout(id);
  }, []);

  const set = (field: keyof AppointmentData, value: string) => {
    setData((d) => ({ ...d, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onBlur = (field: Field) => {
    const msg = validateField(field, data, today);
    setErrors((e) => ({ ...e, [field]: msg }));
  };

  const focusFirstInvalid = (errs: Errors) => {
    const order: Field[] = ["name", "phone", "email", "treatment", "date", "message"];
    const first = order.find((f) => errs[f]);
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // silently drop bots
    const fields: Field[] = ["name", "phone", "email", "treatment", "date", "message"];
    const next: Errors = {};
    fields.forEach((f) => {
      const msg = validateField(f, data, today);
      if (msg) next[f] = msg;
    });
    setErrors(next);
    if (Object.keys(next).length > 0) {
      focusFirstInvalid(next);
      return;
    }
    setStatus("loading");
    try {
      await submitAppointment(data);
      setStatus("success");
    } catch {
      setStatus("idle");
    }
  };

  const reset = () => {
    setData({ ...EMPTY, treatment: defaultTreatment });
    setHoneypot("");
    setErrors({});
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center text-center py-10">
        <CheckCircle2 size={56} className="text-[#7952A3]" />
        <h3 className="mt-4 text-2xl font-serif font-bold text-heading">Request received (demo)</h3>
        <p className="mt-3 text-body max-w-md">
          This is a demo form. No appointment has been booked and no data was sent. Connect a backend to enable
          real bookings.
        </p>
        <button
          onClick={reset}
          className="mt-6 w-full sm:w-auto rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-6 py-3 font-semibold"
        >
          Send another request
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full min-h-12 rounded-xl border bg-[#F8F5FF] px-4 py-3 text-base text-[#30263D] placeholder:text-[#756C80]/60 focus:outline-none focus:border-[#A77BCE] focus:ring-4 focus:ring-[#A77BCE]/15";
  const inputOk = "border-border";
  const inputErr = "border-red-400";
  const label = "block text-sm font-medium text-[#30263D] mb-1.5";
  const errText = "mt-1 text-sm text-red-600";

  const fieldError = (f: Field) =>
    errors[f] ? (
      <p id={`${f}-error`} className={errText}>
        {errors[f]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      {/* Honeypot (hidden from users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="honeypot">Leave this field empty</label>
        <input
          id="honeypot"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-1">
          <label htmlFor="name" className={label}>
            Full Name <span className="text-[#A77BCE]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your full name"
            value={data.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => onBlur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
          />
          {fieldError("name")}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className={label}>
            Phone Number <span className="text-[#A77BCE]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+92 300 0000000"
            value={data.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={() => onBlur("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${inputBase} ${errors.phone ? inputErr : inputOk}`}
          />
          {fieldError("phone")}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className={label}>
            Email Address <span className="text-[#A77BCE]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
          />
          {fieldError("email")}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="treatment" className={label}>
            Select Treatment <span className="text-[#A77BCE]">*</span>
          </label>
          <select
            id="treatment"
            name="treatment"
            value={data.treatment}
            onChange={(e) => set("treatment", e.target.value)}
            onBlur={() => onBlur("treatment")}
            aria-invalid={!!errors.treatment}
            aria-describedby={errors.treatment ? "treatment-error" : undefined}
            className={`${inputBase} ${errors.treatment ? inputErr : inputOk}`}
          >
            <option value="">Choose a treatment</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          {fieldError("treatment")}
        </div>

        <div className="col-span-full sm:col-span-2">
          <label htmlFor="date" className={label}>
            Preferred Date <span className="text-[#A77BCE]">*</span>
          </label>
          <input
            id="date"
            name="date"
            type="date"
            min={today || undefined}
            value={data.date}
            onChange={(e) => set("date", e.target.value)}
            onBlur={() => onBlur("date")}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={`${inputBase} ${errors.date ? inputErr : inputOk}`}
          />
          {fieldError("date")}
        </div>

        <div className="col-span-full sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about your skin concerns..."
            value={data.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => onBlur("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputBase} ${errors.message ? inputErr : inputOk}`}
          />
          {fieldError("message")}
        </div>

        <div className="col-span-full sm:col-span-2">
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-deep text-white py-4 font-semibold shadow-lg shadow-[#A77BCE]/30 transition hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {status === "loading" && <Loader2 size={20} className="animate-spin" />}
            {status === "loading" ? "Sending..." : "Request Appointment"}
          </button>
        </div>
      </div>
    </form>
  );
}