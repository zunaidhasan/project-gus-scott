import { createFileRoute, Link } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { SubmitBtn } from "@/components/site/Buttons";
import { saveLead } from "@/lib/leads";

export const Route = createFileRoute("/subscribe")({
  component: SubscribePage,
  head: () => ({
    meta: [
      { title: "Subscribe — GUS" },
      {
        name: "description",
        content: "Subscribe for notes on high-performance buildings, systems and delivery.",
      },
    ],
  }),
});

function SubscribePage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    saveLead({
      kind: "subscribe",
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
    });
    setSent(true);
  }

  return (
    <SiteShell>
      <main className="mx-auto max-w-[640px] px-5 py-20 md:py-28">
        <p className="label-kicker">Briefing</p>
        <h1 className="text-display mt-3 text-[40px] md:text-[52px]">Subscribe</h1>
        <p className="mt-5 text-[16px] leading-[1.65] text-muted">
          Occasional notes on systems, products and the work of delivering high-performance buildings.
          No noise.
        </p>

        {sent ? (
          <div className="mt-10 border border-line bg-cream p-8">
            <h2 className="text-[22px] font-medium">You’re on the list.</h2>
            <p className="mt-3 text-[15px] text-muted">We’ll be in touch when there is something worth sending.</p>
            <Link to="/" className="mt-6 inline-block text-[13px] underline underline-offset-4">
              Back to GUS
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 grid gap-4">
            <label className="grid gap-1.5">
              <span className="text-[12px] font-medium tracking-[0.04em] text-muted">Name</span>
              <input
                name="name"
                required
                className="min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
              />
            </label>
            <label className="grid gap-1.5">
              <span className="text-[12px] font-medium tracking-[0.04em] text-muted">Email</span>
              <input
                name="email"
                type="email"
                required
                className="min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
              />
            </label>
            <SubmitBtn className="justify-self-start">Subscribe</SubmitBtn>
          </form>
        )}
      </main>
    </SiteShell>
  );
}
