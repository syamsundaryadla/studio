import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Users, CalendarCheck, MessageSquare, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images.json";
import Footer from "@/components/layout/Footer";

const heroImage = placeholderImages.find(p => p.id === "hero");

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">TeamUp Hack</h1>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-primary/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
                Build Winning Teams, Not Just Code
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
                Tired of ghosting and mismatched skills? TeamUp Hack helps you find reliable hackathon partners you can trust.
                </p>
                <Button size="lg" className="mt-8" asChild>
                <Link href="/dashboard">Find Your Team Now</Link>
                </Button>
            </div>
        </section>


        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">Why TeamUp Hack?</h3>
              <p className="text-muted-foreground mt-2">Everything you need to form a successful hackathon team.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary" />
                    <span>Trust-First Matching</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Connect with peers only after mutual interest. Say goodbye to awkward cold messages.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarCheck className="text-primary" />
                    <span>Chemistry Checks</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Schedule optional 15-minute video calls to ensure you vibe with your potential teammates before committing.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="text-primary" />
                    <span>Detailed Profiles</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Go beyond just skills. See availability, experience levels, and portfolio links to make informed decisions.
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="text-primary" />
                    <span>Secure Messaging</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Once a connection is mutual, use our built-in messenger to coordinate and plan your project.
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="text-accent" />
                    <span>AI-Powered Highlighting</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Our AI analyzes your chats to suggest which of your skills to highlight, boosting your matching potential.
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 1.017c.583.72 2.455 3.033 2.455 5.215 0 1.933-1.094 3.5-2.455 3.5s-2.455-1.567-2.455-3.5c0-2.182 1.872-4.495 2.455-5.215z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19.455 8.232c.583.72 2.455 3.033 2.455 5.215 0 1.933-1.094 3.5-2.455 3.5s-2.455-1.567-2.455-3.5c0-2.182 1.872-4.495 2.455-5.215z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.545 8.232c.583.72 2.455 3.033 2.455 5.215 0 1.933-1.094 3.5-2.455 3.5S2.09 15.38 2.09 13.447c0-2.182 1.872-4.495 2.455-5.215z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14.732v6.25"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19.455 16.732l-3.5-3.5"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.545 16.732l3.5-3.5"
                      />
                    </svg>
                    <span>Hackathon Specific</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Form teams in the context of specific hackathons you plan to attend.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
