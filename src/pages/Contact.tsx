// File: Contact.tsx
// Purpose: Contact page with a validated form (name, email, message).
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { useToast } from "@/hooks/use-toast";

interface FormState { name: string; email: string; message: string }
type Errors = Partial<Record<keyof FormState, string>>;

// Lightweight client-side validation — kept here to avoid extra deps.
const validate = (v: FormState): Errors => {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  else if (v.name.length > 100) e.name = "Name must be under 100 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email.";
  else if (v.email.length > 255) e.email = "Email must be under 255 characters.";
  if (!v.message.trim()) e.message = "Please write a short message.";
  else if (v.message.length > 1000) e.message = "Message must be under 1000 characters.";
  return e;
};

const Contact = () => {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const { toast } = useToast();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length === 0) {
      toast({ title: "Message sent", description: "We'll get back to you within one business day." });
      setForm({ name: "", email: "", message: "" });
    }
  };

  const field = (k: keyof FormState) =>
    "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent " +
    (errors[k] ? "border-destructive" : "border-border");

  return (
    <PageLayout>
      <PageHeader eyebrow="Contact" title="Talk to the team."
        lede="Tell us a little about your project and we'll route you to the right person." />
      <section className="section">
        <div className="container-page max-w-2xl">
          <Card>
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="name">Name</label>
                <input id="name" className={field("name")} value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="email">Email</label>
                <input id="email" type="email" className={field("email")} value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="message">Message</label>
                <textarea id="message" rows={5} className={field("message")} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">Send message</Button>
            </form>
          </Card>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
