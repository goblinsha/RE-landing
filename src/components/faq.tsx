import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "How is this different from all the other real estate courses out there?",
      answer: "Most courses teach you how to work harder - more calls, more doors, more hours. The Zero-Call System teaches you to work smarter by building a system that attracts motivated sellers to you. Instead of competing with 50 other investors for the same lead, you'll be the only option in untapped markets. This isn't theory - it's a proven system that 122+ students have used to build real businesses."
    },
    {
      question: "I've never done real estate investing before. Will this work for beginners?",
      answer: "Absolutely. In fact, beginners often do better because they don't have bad habits to unlearn. The Zero-Call System is designed to work regardless of your experience level. We start with the fundamentals and build up systematically. Many of our most successful students were complete beginners when they started."
    },
    {
      question: "How much money do I need to get started after the course?",
      answer: "The beauty of wholesaling is that you don't need your own money to buy properties. However, you should have $2,000-$5,000 set aside for marketing and basic business expenses. The system is designed to be cash-flow positive quickly, with most students covering their expenses within their first few deals."
    },
    {
      question: "What if real estate investing is illegal or restricted in my area?",
      answer: "Wholesaling is legal in all 50 states, though some have specific regulations. Part of the training covers how to operate legally and ethically in any market. We provide legal document templates and guidance on compliance. If you have specific concerns about your area, our legal resources will address them."
    },
    {
      question: "How much time do I need to dedicate to this per week?",
      answer: "The system is designed for busy people. During the 12-week training, plan on 5-10 hours per week for lessons and implementation. Once your system is running, most students spend just 10-15 hours per week on their business, with 2 focused hours each morning reviewing and following up with leads."
    },
    {
      question: "I've tried cold calling and it didn't work. How do I know this will be different?",
      answer: "That's exactly why this system exists. Cold calling has a 1-2% success rate and gets worse every year as more people use call blocking. The Zero-Call System flips the script - instead of chasing people who don't want to hear from you, you attract people who are actively looking for a solution. The quality of leads is incomparably better."
    },
    {
      question: "What kind of support do I get after the 12 weeks?",
      answer: "You get lifetime access to the course materials and 1 full year of access to our private Facebook community and weekly group coaching calls. This ongoing support ensures you stay on track and can get help as your business grows and evolves."
    },
    {
      question: "Can I do this part-time while keeping my job?",
      answer: "Yes, many of our students start part-time. The system is designed to work around your schedule. Ashley Cooper (one of our testimonials) built her business as a side hustle while working full-time and was able to transition to real estate full-time within a year."
    },
    {
      question: "What if I'm in a competitive market like Los Angeles or New York?",
      answer: "Perfect! Competitive markets are exactly where the 'ignored markets' strategy shines. While everyone fights over the same expensive areas, you'll be finding opportunities in overlooked submarkets just 20-30 minutes away. Some of our biggest success stories come from students in major metropolitan areas."
    },
    {
      question: "How quickly can I expect to see results?",
      answer: "Most students start seeing improved lead quality within 30-45 days of implementation. First deals typically happen within 60-90 days. However, this depends on your commitment to following the system. Students who implement consistently see results faster than those who only work on it occasionally."
    },
    {
      question: "What's your refund policy?",
      answer: "We offer a 30-day, 100% money-back guarantee. If you implement the system for 30 days and don't see significant improvement in your lead quality and business efficiency, we'll refund every penny, no questions asked. We can offer this because the system works when you follow it."
    },
    {
      question: "Do you provide contracts and legal documents?",
      answer: "Yes, you get access to our complete library of proven contracts and legal documents, including purchase agreements, assignment contracts, and disclosure forms. These are the same documents our successful students use, and they're regularly updated to ensure compliance."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to the most common questions about the Zero-Call System and real estate investing.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg shadow-sm border border-gray-200">
                <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                  <span className="text-lg text-gray-900 pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-xl mb-2 text-gray-900">
                Still Have Questions?
              </h3>
              <p className="text-gray-600">
                Join our program and get direct access to our coaches and successful students in our private Facebook community. 
                Your questions will be answered by people who've been exactly where you are now.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}