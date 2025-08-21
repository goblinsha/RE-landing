import { Clock, Target, TrendingUp, Users, Zap, Shield } from "lucide-react";

export function ValueGrid() {
  const values = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Inbound Leads While You Sleep",
      description: "Wake up to motivated sellers who found YOU, not the other way around. Our system works 24/7 to attract quality leads."
    },
    {
      icon: <Clock className="w-8 h-8 text-green-600" />,
      title: "2 Hours Daily Maximum",
      description: "Spend your mornings reviewing pre-qualified leads instead of making 200+ rejection calls. More deals, less grind."
    },
    {
      icon: <Target className="w-8 h-8 text-purple-600" />,
      title: "Zero Competition Markets",
      description: "Target 'ignored' markets where other investors don't operate. Less competition = better margins for you."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-red-600" />,
      title: "Predictable Income Growth",
      description: "Build a system that generates consistent results month after month. Scale your income, not your hours."
    },
    {
      icon: <Users className="w-8 h-8 text-indigo-600" />,
      title: "Team-Powered Business",
      description: "Build a small team that handles 90% of operations. Focus on growth while they handle the execution."
    },
    {
      icon: <Shield className="w-8 h-8 text-emerald-600" />,
      title: "Proven by 122 Students",
      description: "Join investors who've already made their first $10K+ using this exact system. No guesswork, just results."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            Why the Zero-Call System Works When Everything Else Fails
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stop competing in crowded markets and start dominating untapped opportunities with a system designed for the modern real estate investor.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
            >
              <div className="mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl mb-3 text-gray-900">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}