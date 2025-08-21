import { Button } from "./ui/button";

type CTABannerProps = { onCTAClick: () => void };

export function CTABanner({ onCTAClick }: CTABannerProps) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <div>
          <h3>Ready to make your first $10K in 45 days?</h3>
          <p>Book your free strategy call now — only 10 spots available this month.</p>
        </div>
        <Button onClick={onCTAClick} variant="secondary" className="bg-orange-600 hover:bg-orange-700 text-white">
          Book Free Strategy Call
        </Button>
      </div>
    </section>
  );
}