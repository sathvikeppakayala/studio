import Image from "next/image";
import { OnboardingForm } from "@/components/onboarding-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function WelcomePage() {
  const welcomeImage = PlaceHolderImages.find(img => img.id === "welcome-hero");

  return (
    <div className="relative min-h-screen w-full lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="mx-auto grid w-full max-w-md gap-6">
            <Card className="w-full border-0 shadow-none sm:border sm:shadow-sm">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold font-headline tracking-tight">Welcome to MindEase AI</CardTitle>
                    <CardDescription>A safe space to explore your feelings. Let's get to know you a bit.</CardDescription>
                </CardHeader>
                <CardContent>
                    <OnboardingForm />
                </CardContent>
            </Card>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        {welcomeImage && (
          <Image
            src={welcomeImage.imageUrl}
            alt={welcomeImage.description}
            fill
            className="object-cover"
            data-ai-hint={welcomeImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent"></div>
      </div>
    </div>
  );
}
