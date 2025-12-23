import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const freeFeatures = [
  "Create a detailed profile",
  "Browse hackathons and users",
  "Send unlimited connect requests",
  "Mutual-only messaging",
];

const premiumFeatures = [
  "All features from the Free tier",
  "Unlimited scheduled meetings",
  "Priority visibility in search results",
  "'Serious Hacker' badge on your profile",
  "AI-powered skill highlighting",
];

export default function PricingPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Choose Your Plan
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Get the most out of TeamUp Hack. Cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Free Tier */}
        <Card className="border-gray-300">
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <CardDescription>For casual hackers getting started.</CardDescription>
            <div className="text-4xl font-bold pt-4">$0 <span className="text-lg font-normal text-muted-foreground">/ month</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-semibold">Includes:</p>
            <ul className="space-y-2">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
               <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span className="text-muted-foreground">
                    <span className="font-bold text-foreground">5</span> scheduled meetings per month
                  </span>
                </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>
              Your Current Plan
            </Button>
          </CardFooter>
        </Card>

        {/* Premium Tier */}
        <Card className="border-primary shadow-lg relative">
            <div className="absolute top-0 right-4 -mt-3">
                <div className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                </div>
            </div>
          <CardHeader>
            <CardTitle>Premium</CardTitle>
            <CardDescription>For serious hackers who want to win.</CardDescription>
            <div className="text-4xl font-bold text-primary pt-4">$9 <span className="text-lg font-normal text-muted-foreground">/ month</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="font-semibold">Everything in Free, plus:</p>
            <ul className="space-y-2">
              {premiumFeatures.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              Upgrade to Premium
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
