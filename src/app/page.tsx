import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, UtensilsCrossed, Target } from "lucide-react";
import { Logo } from "@/components/logo";
import { placeholderImages } from "@/lib/placeholder-images";

const heroImage = placeholderImages.find(p => p.id === 'hero');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Logo />
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link
            href="/login"
            className="text-sm font-medium hover:underline underline-offset-4 text-blue-600"
            prefetch={false}
          >
            Login
          </Link>
          <Button asChild>
            <Link href="/register" prefetch={false}>
              Get Started
            </Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full pt-12 md:pt-24 lg:pt-32">
          <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
              <div>
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-headline">
                  Find Your Balance with Weightify
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                  Your personal guide to achieving your weight goals through smart calorie tracking, personalized meal
                  suggestions, and effective workout plans.
                </p>
                <div className="mt-6">
                  <Button asChild size="lg">
                    <Link href="/register" prefetch={false}>
                      Start Your Journey
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex justify-center">
                {heroImage && (
                    <Image
                      src={heroImage.imageUrl}
                      width={600}
                      height={400}
                      alt={heroImage.description}
                      data-ai-hint={heroImage.imageHint}
                      className="mx-auto aspect-[3/2] overflow-hidden rounded-xl object-cover"
                    />
                )}
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Features to Fuel Your Success</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Weightify provides all the tools you need to take control of your health and fitness journey.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              <Link href="/dashboard" className="block hover:scale-105 transition-transform">
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>Calorie Calculator</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Calculate your daily calorie needs based on your unique body metrics, activity level, and weight goals.
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/dashboard" className="block hover:scale-105 transition-transform">
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <UtensilsCrossed className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>AI Recipe Suggestions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Get delicious, AI-powered meal ideas that fit your calorie targets and dietary preferences.
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/dashboard" className="block hover:scale-105 transition-transform">
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Dumbbell className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>AI Workout Planner</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Discover effective, AI-suggested workouts to help you burn calories and build strength.
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Weightify. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
