import { createFileRoute } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { SubmitBtn } from "@/components/site/Buttons";
import { saveLead } from "@/lib/leads";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — GUS" },
      { name: "description", content: "Start a conversation about your high-performance building project." },
    ],
  }),
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    saveLead({
      kind: "contact",
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      projectType: String(data.get("projectType") || ""),
      message: String(data.get("message") || ""),
    });
    setSent(true);
  }

  return (
    <SiteShell>
      <main className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div>
          <p className="label-kicker">Contact</p>
          <h1 className="text-display mt-3 text-[40px] md:text-[52px]">What are you building?</h1>
          <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted">
            Tell us about the project. We’ll come back with a clear next step — not a generic pitch.
          </p>
          <p className="mt-8 text-[13px] text-muted">
            Prefer email?{" "}
            <a className="underline decoration-line underline-offset-4 hover:text-ink" href="mailto:hello@gus.studio">
              hello@gus.studio
            </a>
          </p>
        </div>

        {sent ? (
          <div className="border border-line bg-cream p-8">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Received</p>
            <h2 className="mt-3 text-[24px] font-medium">Thank you.</h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-muted">
              We’ve logged your enquiry. A member of the GUS team will follow up shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <Field label="Company" name="company" />
            <label className="grid gap-1.5">
              <span className="text-[12px] font-medium tracking-[0.04em] text-muted">Project type</span>
              <select
                name="projectType"
                className="min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
                defaultValue=""
              >
                <option value="" disabled>
                  Select project type
                </option>
                <option>New construction</option>
                <option>Renovation / Retrofit</option>
                <option>Master planning</option>
                <option>Other</option>
              </select>
            </label>
            <label className="grid gap-1.5">
              <span className="text-[12px] font-medium tracking-[0.04em] text-muted">Message</span>
              <textarea
                name="message"
                rows={5}
                className="border border-line bg-paper px-3 py-3 text-[14px] outline-none focus:border-ink"
                placeholder="Tell us about your project…"
              />
            </label>
            <SubmitBtn className="justify-self-start">Send Message</SubmitBtn>
          </form>
        )}
      </main>
    </SiteShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[12px] font-medium tracking-[0.04em] text-muted">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
      />
    </label>
  );
}
