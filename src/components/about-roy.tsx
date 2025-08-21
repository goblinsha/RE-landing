import { Button } from "./ui/button";
import { TrendingUp, Users, Heart } from "lucide-react";

interface AboutRoyProps {
  onCTAClick: () => void;
}

export function AboutRoy({ onCTAClick }: AboutRoyProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">
              About Roy
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* Roy's Photo */}
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1612014206380-b282e27ebb7b?w=300&h=300&fit=crop&crop=face"
                alt="Roy"
                className="w-64 h-64 rounded-full mx-auto object-cover border-4 border-blue-500 shadow-lg"
              />
            </div>

            {/* Story */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <p className="text-lg text-gray-700 mb-4">
                  <strong>
                    5 years ago, I was a DoorDash driver with
                    $500 in my bank account, living at my mom's
                    house.
                  </strong>
                </p>

                <p className="text-lg text-gray-700 mb-4">
                  I woke up exhausted every morning, knowing I
                  had to focus on "making money" just to cover
                  my next bill.
                </p>

                <p className="text-lg text-gray-700 mb-6">
                  <strong className="text-red-600">
                    The traditional route was killing me.
                  </strong>
                </p>

                <div className="bg-blue-50 rounded-lg p-6 mb-6">
                  <p className="text-lg text-gray-700 mb-4">
                    <strong>
                      One day, I discovered Digital Real Estate.
                    </strong>
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                      <span>
                        Within one month - my first $10,000 was
                        wired to my bank account.
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                      <span>
                        Within one year - I grew my real estate
                        company to over $105,000 in revenue from
                        my mom's laptop.
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                      <span>
                        6 months ago, my business crossed over
                        $1M in just a couple of years.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-6 mb-6">
                  <div className="flex items-start gap-3 mb-4">
                    <Heart className="w-6 h-6 text-red-500 mt-1" />
                    <div>
                      <p className="text-lg text-gray-700 mb-2">
                        Building this company was exciting, but{" "}
                        <strong>
                          helping homeowners in desperate
                          situations gave me true purpose.
                        </strong>
                      </p>
                      <p className="text-lg text-gray-700">
                        It gave me freedom. It gave me my life
                        back.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xl text-gray-900 mb-6">
                  <strong>
                    Now I work 2 hours per day and help people
                    like you build the life of their dreams.
                  </strong>
                </p>

                <Button
                  onClick={onCTAClick}
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg w-full"
                >
                  Book Your Free Strategy Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}