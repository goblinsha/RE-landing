import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle, Zap, Users, Target, Gift } from "lucide-react";

interface ProgramIncludedProps {
  onCTAClick: () => void;
}

export function ProgramIncluded({ onCTAClick }: ProgramIncludedProps) {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Lead Gen Autopilot",
      description: "7 inbound channels, 700% ROI"
    },
    {
      icon: <Target className="w-8 h-8 text-green-600" />,
      title: "CRM & Automation Done-For-You",
      description: "Show-up rates up to 85%"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "24/7 Team Scaling System",
      description: "Hire, train, exit operations"
    }
  ];

  const bonuses = [
    {
      title: "5 Hot Leads from Roy's CRM",
      value: "$2,500",
      status: "FREE"
    },
    {
      title: "Assignment Fee Maximizer Training", 
      value: "$1,997",
      status: "FREE"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl mb-6 text-gray-900">
              What's Included In The Program
            </h2>
            <p className="text-xl text-gray-600">
              You Get The Complete Zero-Call System:
            </p>
          </div>

          {/* Main Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg border-2 border-gray-100 hover:border-blue-300 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bonuses */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-8 mb-8 border-2 border-yellow-300">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Gift className="w-8 h-8 text-orange-600" />
              <h3 className="text-2xl text-gray-900">Exclusive Bonuses</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {bonuses.map((bonus, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border-2 border-orange-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg text-gray-900 flex-1">
                      BONUS #{index + 1}: {bonus.title}
                    </h4>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 line-through">
                        ({bonus.value} Value)
                      </div>
                      <Badge className="bg-red-600 text-white">
                        {bonus.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button onClick={onCTAClick} size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-4 text-xl mb-4">
              Book Your Free Strategy Call
            </Button>
            <p className="text-gray-600">
              See if you qualify for the Zero-Call System
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}