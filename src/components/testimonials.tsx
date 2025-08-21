import { DollarSign, TrendingUp, Users } from "lucide-react";
import { Card } from "./ui/card";

export function Testimonials() {
  const testimonials = [
    {
      name: "Jake",
      title: "Former Taxi Driver",
      result: "From $0 to $500,000 in one year",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      quote: "I was working 14 hours a day for pennies. Zero-Call System gave me the ability to spend 2 hours in the morning on business and spend the rest of the day with my family. In one year - half a million in revenue.",
      highlight: "$500,000"
    },
    {
      name: "Maria",
      title: "Mother of Two", 
      result: "$21,000 on first deal in 30 days",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      quote: "I was terrified of cold calling, too shy to talk to strangers. Roy showed me how inbound leads find me instead. $21k on my first deal changed my entire life.",
      highlight: "$21,000"
    },
    {
      name: "Tom",
      title: "Ex-Realtor",
      result: "From agent to $250k in months",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      quote: "Worked as an agent for 10 years, barely making ends meet. Zero-Call System opened my eyes to how money is REALLY made in real estate.",
      highlight: "$250k+"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl mb-6 text-gray-900">
            Transformation Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real people, real results using the Zero-Call System
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200 hover:shadow-xl transition-shadow duration-300">
              {/* Screenshot-style header */}
              <div className="bg-gray-100 rounded-t-lg p-3 mb-4 -mx-6 -mt-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="ml-4 text-xs text-gray-600">Screenshot testimonial</div>
                </div>
              </div>
              
              {/* Result highlight */}
              <div className="text-center mb-4">
                <div className="text-3xl text-green-600 mb-2">
                  {testimonial.highlight}
                </div>
                <div className="text-lg text-gray-900 mb-1">
                  {testimonial.result}
                </div>
              </div>
              
              <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center gap-3">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-lg text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.title}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto border-2 border-blue-200">
            <h3 className="text-2xl mb-2 text-gray-900">
              Join 122+ People Who Made $10K+ Their First Month
            </h3>
            <p className="text-gray-600">
              These aren't cherry-picked results. This is what happens when you stop chasing and start attracting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}