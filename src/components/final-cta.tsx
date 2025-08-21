import { Button } from "./ui/button";
import { Clock, Users } from "lucide-react";

interface FinalCTAProps {
  onCTAClick: () => void;
}

export function FinalCTA({ onCTAClick }: FinalCTAProps) {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl mb-8 leading-tight">
            "If you want to make your first $10K in real estate — without buying, selling, or hustling — this is the only logical choice."
          </h2>
          
          <Button onClick={onCTAClick} size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-4 text-2xl mb-8">
            Book Your Free Strategy Call
          </Button>

          {/* Urgency Footer */}
          <div className="bg-white bg-opacity-20 rounded-lg p-6 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-yellow-300" />
              <h3 className="text-xl">Final Warning</h3>
            </div>
            <p className="text-lg mb-2">
              <strong>P.S. Only 10 new clients/month (verified capacity).</strong>
            </p>
            <p className="text-lg mb-2">
              Spots usually fill in 7 days. Next wave is priced at $7,997.
            </p>
            <p className="text-xl">
              <strong>If you want in at $4,997, book your call now.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}