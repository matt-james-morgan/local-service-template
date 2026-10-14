import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/site.config";
import { ContactForm, type Field } from "@/components/shared/ContactForm";
import { Faq } from "@/components/shared/Faq";
import { SectionHeading } from "./SectionHeading";
import { smsHref, telHref } from "./links";

const fields: Field[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "service", label: "Service", type: "select", options: site.services.map((s) => s.name), required: true, half: true },
  { name: "days", label: "Which days?", placeholder: "e.g. Mon, Wed, Fri", half: true },
  { name: "details", label: "Tell us about your dog", type: "textarea", placeholder: "Name, breed, age, and anything we should know" },
];

export function Quote() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        <div id="faq">
          <SectionHeading eyebrow="FAQ" title="Questions?" />
          <div className="mt-6">
            <Faq items={site.faq} />
          </div>
        </div>

        <div id="quote">
          <div className="rounded-[var(--radius-card)] bg-ink p-5 text-bg sm:p-8 [&_.field]:border-bg/15 [&_.field]:bg-bg/[0.06] [&_.field]:text-bg [&_.text-muted]:text-bg/60 [&_label]:text-bg/90 [&_label_span]:text-lime">
            <h2 className="text-4xl leading-tight md:text-5xl">Get a free quote</h2>
            <p className="mt-3 mb-6 text-bg/70">We reply within a day, then book a free meet & greet.</p>
            <ContactForm
              fields={fields}
              endpoint={site.formEndpoint}
              email={site.email}
              subject="Quote request"
              submitLabel="Send my request"
              className="[&_.btn-primary]:bg-lime [&_.btn-primary]:text-lime-ink"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={telHref} className="btn btn-secondary">
              <Phone className="size-5" />
              Call
            </a>
            <a href={smsHref} className="btn btn-secondary">
              <MessageCircle className="size-5" />
              Text
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
