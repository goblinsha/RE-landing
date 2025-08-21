import { Star, DollarSign, Users, Clock } from "lucide-react";

export function TrustBar() {
  const stats = [
    {
      icon: <Users className="w-6 h-6 text-green-600" />,
      value: "122+",
      label: "Students Succeeded"
    },
    {
      icon: <DollarSign className="w-6 h-6 text-green-600" />,
      value: "$10K+",
      label: "First Deal Average"
    },
    {
      icon: <Clock className="w-6 h-6 text-green-600" />,
      value: "0",
      label: "Cold Calls Required"
    },
    {
      icon: <Star className="w-6 h-6 text-green-600" />,
      value: "4.9/5",
      label: "Student Rating"
    }
  ];

  return (
    <section className="py-12 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-gray-300 text-lg">
            Trusted by real estate investors who chose to stop grinding and start growing
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-2">
                {stat.icon}
              </div>
              <div className="text-2xl md:text-3xl mb-1 text-white">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}