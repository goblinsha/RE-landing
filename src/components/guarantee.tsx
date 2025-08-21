import { Shield, DollarSign, Clock, Users } from "lucide-react";

export function Guarantee() {
  return (
    <section className="py-16 bg-green-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-20 h-20 text-green-400 mx-auto mb-6" />
          
          <h2 className="text-3xl md:text-5xl mb-6">
            IRON-CLAD "45 DAYS OR WE PAY YOU $500" GUARANTEE
          </h2>
          
          <div className="bg-green-800 rounded-lg p-8 mb-8">
            <p className="text-2xl mb-6 leading-relaxed">
              If within 45 days you don't make your first $10,000 using the Zero-Call System - we don't just refund your money.
            </p>
            <p className="text-3xl text-yellow-400 mb-6">
              <strong>We PAY YOU $500 for your time.</strong>
            </p>
            <p className="text-xl text-gray-300">
              No questions asked. No fine print.
            </p>
          </div>

          {/* Why We Can Guarantee */}
          <div className="bg-white text-gray-900 rounded-lg p-8 mb-8">
            <h3 className="text-2xl mb-6">
              Why can we guarantee this?
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="text-xl mb-2">122 Clients</h4>
                <p className="text-gray-600">
                  In 18 months, 122 clients have made their first $10K+ in real estate.
                </p>
              </div>
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="text-xl mb-2">Proven System</h4>
                <p className="text-gray-600">
                  The system works if you work it. No guesswork, just proven methods.
                </p>
              </div>
              <div className="text-center">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="text-xl mb-2">45 Days</h4>
                <p className="text-gray-600">
                  Enough time to implement and see real results in your business.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-100 text-gray-900 rounded-lg p-6">
            <p className="text-lg">
              <strong>This guarantee is better than risk-free.</strong> You literally get paid to try the system that's already changed 122+ lives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}