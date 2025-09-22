import ConsultationForm from '@/components/consultation-form';

export default function CtaSection() {
  return (
    <section id="consultation" className="w-full bg-secondary py-16 md:py-24">
      <div className="container mx-auto grid max-w-4xl grid-cols-1 gap-8 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <div className="space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Ready to Elevate Your Business?
          </h2>
          <p className="text-muted-foreground md:text-lg">
            Our experts are here to help you navigate the complexities of the cloud. Request a free, no-obligation consultation to discover how CloudRise can accelerate your innovation and drive growth.
          </p>
        </div>
        <div className="rounded-lg bg-card p-8 shadow-lg">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
