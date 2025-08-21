import { CheckCircle, Play, FileText, Users } from "lucide-react";
import { Badge } from "./ui/badge";

export function Curriculum() {
  const modules = [
    {
      title: "Module 1: Market Intelligence & Selection",
      duration: "Week 1-2",
      description: "Discover the 'ignored' markets where competition is minimal and motivated sellers are abundant.",
      lessons: [
        "How to identify underserved markets other investors miss",
        "Geographic arbitrage strategies for maximum ROI",
        "Market research tools that actually work",
        "Setting up your territory for long-term dominance"
      ]
    },
    {
      title: "Module 2: Inbound Lead Generation System",
      duration: "Week 3-4", 
      description: "Build the automated system that attracts motivated sellers to you instead of chasing them.",
      lessons: [
        "The 'Magnet Method' for attracting quality leads",
        "Digital marketing funnels that convert",
        "Content strategies that build trust before contact",
        "Automated follow-up sequences that nurture leads"
      ]
    },
    {
      title: "Module 3: Pre-Qualification & Deal Analysis",
      duration: "Week 5-6",
      description: "Learn to quickly identify profitable deals and avoid time-wasters before you ever speak to them.",
      lessons: [
        "The 5-minute deal qualification framework",
        "Advanced ARV calculation methods",
        "Risk assessment and mitigation strategies",
        "When to walk away (and how to do it gracefully)"
      ]
    },
    {
      title: "Module 4: High-Value Conversations",
      duration: "Week 7-8",
      description: "Master the art of consultative selling where sellers see you as the solution, not the problem.",
      lessons: [
        "The trust-building conversation framework",
        "Handling objections before they arise",
        "Creating win-win scenarios every time",
        "Closing techniques that feel natural"
      ]
    },
    {
      title: "Module 5: Team Building & Automation",
      duration: "Week 9-10",
      description: "Scale your business by building a lean team that handles operations while you focus on growth.",
      lessons: [
        "Hiring and training virtual assistants",
        "Creating systems and processes that run without you",
        "Quality control and performance management",
        "When and how to expand your team"
      ]
    },
    {
      title: "Module 6: Advanced Scaling Strategies",
      duration: "Week 11-12",
      description: "Take your business to the next level with advanced strategies for consistent growth.",
      lessons: [
        "Multiple market expansion tactics",
        "Joint venture and partnership opportunities", 
        "Exit strategies and business valuation",
        "Building long-term wealth through real estate"
      ]
    }
  ];

  const bonuses = [
    {
      title: "Private Facebook Community",
      description: "24/7 access to fellow students and coaches for support and networking"
    },
    {
      title: "Weekly Group Coaching Calls",
      description: "Live Q&A sessions to get your specific questions answered"
    },
    {
      title: "Deal Review Sessions",
      description: "Get your deals reviewed by our coaches before you commit"
    },
    {
      title: "Contract Templates Library",
      description: "Proven legal documents and contracts you can use immediately"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            12-Week Intensive Program
          </Badge>
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            The Zero-Call System Curriculum
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A step-by-step system that takes you from overwhelmed and overworked to building a predictable, profitable real estate business.
          </p>
        </div>

        {/* Modules */}
        <div className="space-y-8 mb-16">
          {modules.map((module, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="lg:w-1/3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <Badge variant="outline">{module.duration}</Badge>
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">
                    {module.title}
                  </h3>
                  <p className="text-gray-600">
                    {module.description}
                  </p>
                </div>
                
                <div className="lg:w-2/3">
                  <ul className="space-y-3">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <li key={lessonIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bonuses */}
        <div className="bg-blue-50 rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl mb-4 text-gray-900">
              Exclusive Bonuses & Support
            </h3>
            <p className="text-gray-600">
              Get ongoing support and resources to ensure your success beyond the 12-week program.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {bonuses.map((bonus, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg mb-1 text-gray-900">
                      {bonus.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {bonus.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}