import { X, TrendingUp, Users, Zap } from "lucide-react";

export function WhyWrong() {
  const wrongTeachings = [
    "Make 500 cold calls per day",
    "Spend $5,000/month on Zillow leads", 
    "Work 80+ hours per week to succeed",
    "You need years of experience",
    "Location determines your success"
  ];

  const rightWay = [
    { 
      icon: <Users className="w-6 h-6 text-green-600" />,
      text: "90% of top wholesalers get deals from INBOUND leads, not outbound calls"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-600" />,
      text: "They weren't grinding 80-hour weeks or buying expensive lead lists"
    },
    {
      icon: <Zap className="w-6 h-6 text-green-600" />,
      text: "They had cracked 'Reverse Psychology Marketing' - making sellers chase THEM"
    }
  ];

  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl mb-6">
              Why Everything You've Been Taught About Real Estate Wholesaling Is <span className="text-red-500">WRONG</span>
            </h2>
            <p className="text-xl text-gray-300">
              What I'm about to share will challenge everything you believe about making money in real estate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Wrong Way */}
            <div>
              <h3 className="text-2xl mb-6 text-red-500">
                Here's what 99% of "gurus" are teaching you:
              </h3>
              <ul className="space-y-4">
                {wrongTeachings.map((teaching, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <X className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">"{teaching}"</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Personal Story */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h4 className="text-xl mb-4 text-yellow-400">My Story:</h4>
              <p className="text-gray-300 mb-4">
                I used to believe this too. I spent my first year making 1,000+ cold calls per week, buying every software promising "motivated seller lists," and working myself into exhaustion.
              </p>
              <p className="text-2xl text-red-500 mb-4">
                Result? $847 profit in 12 months. Nearly quit.
              </p>
              <p className="text-gray-300">
                <strong className="text-white">Then I discovered something that changed everything...</strong>
              </p>
            </div>
          </div>

          {/* The Discovery */}
          <div className="bg-blue-900 rounded-lg p-8 mb-8">
            <h3 className="text-2xl mb-6 text-center">
              <span className="text-yellow-400">This next part is crucial.</span>
            </h3>
            <p className="text-lg text-gray-300 mb-6">
              I analyzed the top 1% of wholesalers - guys doing $50k+/month consistently. Here's what I found:
            </p>
            
            <div className="space-y-4 mb-6">
              {rightWay.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  {item.icon}
                  <span className="text-white text-lg">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="bg-green-900 rounded-lg p-6">
              <p className="text-lg text-gray-300 mb-4">
                Instead of chasing sellers, they made sellers chase THEM.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                Instead of interrupting people's day with cold calls, they attracted people who were already motivated to sell.
              </p>
              <p className="text-lg text-gray-300">
                Instead of competing with 47 other wholesalers calling the same lead, they became the ONLY option in the seller's mind.
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-3xl mb-4 text-yellow-400">
              This discovery became the foundation of the Zero-Call System.
            </h3>
            <p className="text-xl text-gray-300">
              The Zero-Call System flips the entire industry on its head. You become the hunted, not the hunter.
            </p>
          </div>

          {/* Results */}
          <div className="bg-green-900 rounded-lg p-8 mt-8">
            <h3 className="text-2xl mb-4 text-center">
              But here's where it gets interesting...
            </h3>
            <p className="text-lg text-gray-300 mb-4">
              When I started teaching this method to other struggling wholesalers, something unexpected happened:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">•</span>
                People who had NEVER done a deal before were closing $15k+ assignments in their first 30 days.
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">•</span>
                Ex-agents who couldn't make $3k/month were suddenly hitting $20k+/month.
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">•</span>
                Even people in "terrible" markets were outperforming wholesalers in "golden" markets like Phoenix and Atlanta.
              </li>
            </ul>
            <p className="text-lg text-yellow-400 mt-6">
              <strong>Why? Because location doesn't matter when motivated sellers are finding YOU instead of you hunting for them.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}