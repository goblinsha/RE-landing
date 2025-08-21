export function TwoPaths() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">
              Right now, you're standing in the same place I was years ago — staring at two very different roads.
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Path #1 - The Grind */}
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8">
              <h3 className="text-2xl mb-4 text-red-600">
                Path #1: The Grind Everyone Follows
              </h3>
              <p className="text-gray-700 mb-6">
                You can keep following the outdated playbook that 95% of so-called "wholesalers" swear by:
              </p>
              <ul className="space-y-4 text-gray-700 mb-6">
                <li>Wake up knowing you'll need to hammer 200+ cold calls just to get ignored.</li>
                <li>Spend thousands on Zillow lists and "premium" software that sends the same dead leads to every other investor.</li>
                <li>Work 12-hour days, sacrificing time with your kids, spouse, or your health — because the gurus said "outwork everyone."</li>
                <li>Compete against 30–50 other people calling the same sellers, turning every deal into a race to the bottom.</li>
                <li>Watch others post $30k checks in Facebook groups while your bank account gets smaller.</li>
                <li>Convince yourself "it's just a numbers game," while slowly burning out, doubting yourself, and considering quitting.</li>
              </ul>
              <div className="bg-red-100 p-4 rounded">
                <p className="text-red-800 italic">
                  <strong>That's the reality of Path #1.</strong> It's exhausting. It's crowded. And it's why most people drop out in less than 6 months.
                </p>
              </div>
            </div>

            {/* Path #2 - Zero-Call System */}
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8">
              <h3 className="text-2xl mb-4 text-green-600">
                Path #2: The Road Almost Nobody Knows Exists
              </h3>
              <p className="text-gray-700 mb-6">
                Or… you can choose the same road less than 1% of investors ever discover:
              </p>
              <ul className="space-y-4 text-gray-700 mb-6">
                <li>Wake up to fresh inbound leads that arrived while you slept.</li>
                <li>Spend just 2 focused hours in the morning, reviewing sellers who already want to work with you.</li>
                <li>Work with people who see you as the solution — not another cold caller interrupting dinner.</li>
                <li>Close deals in "ignored" markets because your system attracts sellers everyone else overlooks.</li>
                <li>Watch your income rise predictably month after month — while your workload shrinks.</li>
                <li>Build a small team that handles 90% of the grunt work, leaving you free to focus on growth, travel, and family.</li>
                <li>Feel proud knowing you've built something real — a business that works even when you're not grinding.</li>
              </ul>
              <div className="bg-green-100 p-4 rounded">
                <p className="text-green-800">
                  <strong>That's Path #2. It's the Zero-Call System.</strong> And it's already proven by 122 students who made their first $10k without a single cold call.
                </p>
              </div>
            </div>
          </div>

          {/* Urgency Close */}
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-8 mt-8 text-center">
            <h3 className="text-2xl mb-4 text-gray-900">
              Here's the catch:
            </h3>
            <p className="text-lg text-gray-700 mb-4">
              Every day you delay choosing Path #2 is another day spent stuck on Path #1. Another day of rejection, wasted money, and missed opportunities.
            </p>
            <p className="text-xl text-gray-900 mb-6">
              <strong>The market doesn't wait. Motivated sellers don't wait. Opportunity doesn't wait.</strong>
            </p>
            <p className="text-lg text-gray-700">
              If you're ready to stop spinning your wheels and start building real wealth in real estate, there's only one logical choice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}