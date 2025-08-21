import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";
import { Lock, Phone } from "lucide-react";

type CheckoutSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productLabel?: string;
  priceLabel?: string;
};

export function CheckoutSheet({ 
  open, 
  onOpenChange, 
  productLabel = "Zero-Call System Program", 
  priceLabel = "$4,997" 
}: CheckoutSheetProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function handleBookCall() {
    if (!email || !name || !phone) {
      toast("Please fill in all fields to book your strategy call.");
      return;
    }
    // Demo only — no real booking is processed.
    toast("Strategy call booking initiated — demo only. We'll connect this to real scheduling next.");
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="max-w-lg w-full">
        <SheetHeader>
          <SheetTitle>Book Your Free Strategy Call</SheetTitle>
          <SheetDescription>
            Schedule your complimentary 45-minute strategy session to see if you qualify for the Zero-Call System.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-6">
          <div className="rounded-lg border bg-green-50 p-4">
            <div className="flex items-center gap-3">
              <Phone className="size-5 text-green-600" aria-hidden />
              <p className="text-sm text-green-800">
                <strong>Free 45-minute call</strong> to determine if you're a good fit for the program.
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="name">Full Name *</Label>
            <Input 
              id="name" 
              placeholder="Your full name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="email">Email Address *</Label>
            <Input 
              id="email" 
              placeholder="your.email@example.com" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input 
              id="phone" 
              placeholder="(555) 123-4567" 
              type="tel" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
            />
          </div>
          
          <div className="rounded-lg border bg-blue-50 p-4">
            <h3 className="mb-2">What You'll Get On This Call:</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Analysis of your current real estate situation</li>
              <li>• Custom strategy for your market</li>
              <li>• Zero-Call System overview</li>
              <li>• Qualification for the {priceLabel} program</li>
            </ul>
          </div>
          
          <div className="rounded-lg border bg-yellow-50 p-4">
            <div className="flex items-center gap-3">
              <Lock className="size-5 text-yellow-600" aria-hidden />
              <div>
                <p className="text-sm text-yellow-800 mb-1">
                  <strong>Limited Availability:</strong> Only 10 calls per month
                </p>
                <p className="text-xs text-yellow-700">
                  Program investment: {priceLabel} (was $15,000)
                </p>
              </div>
            </div>
          </div>
          
          <Button className="w-full bg-orange-600 hover:bg-orange-700" onClick={handleBookCall}>
            Book My Free Strategy Call
          </Button>
          
          <p className="text-center text-muted-foreground text-sm">
            No obligation. This is a demo booking system — please don't enter sensitive data.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}