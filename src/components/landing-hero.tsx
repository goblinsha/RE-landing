import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Play, Clock, TrendingUp, Users } from "lucide-react";

interface LandingHeroProps {
  onCTAClick: () => void;
}

export function LandingHero({ onCTAClick }: LandingHeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white pt-16 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl mb-6 text-gray-900 leading-tight">
            How to Make <span className="text-green-600">$10K in 45 Days</span> Flipping Houses — Without Buying, Selling, or Talking to Sellers
          </h1>
          
          {/* Guarantee Badge */}
          <Badge variant="destructive" className="mb-6 text-lg px-6 py-3 bg-red-600 hover:bg-red-700">
            (Or We Pay You $500)
          </Badge>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            You don't need a license, capital, or even a phone script. Just 2 hours a day. We'll give you 5 hot leads from our live CRM — and a team that works 24/7 behind the scenes. All you do is close.
          </p>

          {/* Video Sales Letter Section */}
          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <div className="aspect-video bg-gray-900 rounded-lg mb-6 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-20 h-20 text-white mb-4 mx-auto opacity-80" />
                  <p className="text-white text-lg">Click to Watch</p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded">
                8:47
              </div>
            </div>
            
            <h2 className="text-2xl md:text-3xl mb-4 text-gray-900">
              "The 45-Day House Flip: How We Helped 122 People Make Their First $10K in Real Estate — Without Owning a Single Property"
            </h2>
            
            <Button onClick={onCTAClick} size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-xl">
              Book Your Free Strategy Call
            </Button>
          </div>

          {/* What You Get Preview */}
          <div className="bg-blue-50 rounded-lg p-6 mb-8 text-left">
            <h3 className="text-2xl mb-4 text-center text-gray-900">
              What You Get In The Zero-Call System:
            </h3>
            <ul className="space-y-3 text-gray-700 max-w-3xl mx-auto">
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 mt-1">•</span>
                How to find 100+ motivated sellers in one market without wasting time calling dead leads
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 mt-1">•</span>
                The "2-Hour Power Block" method - work maximum 2 hours daily and earn more than agents working 60+ hours per week
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 mt-1">•</span>
                Automated lead generation system that replaces Zillow and expensive software (saves $2,000+/month)
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 mt-1">•</span>
                Secret assignment fee multiplication strategy - one client raised average deal from $3k to $21k
              </li>
            </ul>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mt-8 text-center">
            <div className="flex items-center">
              <Users className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-gray-600">122+ Success Stories</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-gray-600">$10K+ in 45 Days</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-gray-600">2 Hours Daily Max</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}