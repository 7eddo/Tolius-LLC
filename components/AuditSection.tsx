import AuditForm from "./AuditForm";

export default function AuditSection() {
  return (
    <section id="audit" className="bg-surface section-pad px-6" aria-labelledby="audit-heading">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 id="audit-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Get Your Free Audit.
        </h2>
        <p className="text-white/70 text-base">
          Tell us about your business and we&apos;ll reach out within 24 hours.
        </p>
      </div>
      <AuditForm />
    </section>
  );
}
