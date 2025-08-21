import { Button } from "./ui/button";
import { Badge } from "./ui/badge"; 
import { Clock, Users, Shield } from "lucide-react";

interface PricingProps {
  onCTAClick: () => void;
}

export function Pricing({ onCTAClick }: PricingProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Pricing Display */}
          <div className="bg-white rounded-lg shadow-xl p-8 border-2 border-red-500 relative mb-8">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-2 text-lg">
              Limited Time Offer
            </Badge>
            
            <div className="mb-8">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-4xl text-gray-500 line-through">$15,000</span>
                <span className="text-6xl text-green-600">$4,997</span>
              </div>
              <p className="text-xl text-gray-600">
                Today Only - Save $10,003
              </p>
            </div>

            {/* Multiple CTA Buttons */}
            <div className="space-y-4">
              <Button onClick={onCTAClick} size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-4 text-xl w-full">
                Book Your Free Strategy Call
              </Button>
              
              <Button onClick={onCTAClick} size="lg" variant="outline" className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50 px-12 py-4 text-xl w-full">
                Book Your Free Strategy Call
              </Button>
            </div>
          </div>

          {/* Urgency */}
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-yellow-600" />
              <h3 className="text-xl text-gray-900">Limited Availability</h3>
            </div>
            <p className="text-gray-700 mb-2">
              <strong>P.S. Only 10 new clients/month (verified capacity).</strong>
            </p>
            <p className="text-gray-700 mb-2">
              Spots usually fill in 7 days. Next wave is priced at $7,997.
            </p>
            <p className="text-gray-700">
              <strong>If you want in at $4,997, book your call now.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}