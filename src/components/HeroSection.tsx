import { EyeFollower } from "./EyeFollower";
import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          {/* Eye Collection */}
          <div className="relative mb-12 w-full max-w-4xl">
            {/* Smaller eyes around the main eye */}
            <div className="absolute top-0 left-[10%] animate-float">
              <EyeFollower size="small" />
            </div>
            <div className="absolute top-10 right-[15%] animate-float" style={{ animationDelay: "0.5s" }}>
              <EyeFollower size="small" />
            </div>
            <div className="absolute bottom-20 left-[20%] animate-float" style={{ animationDelay: "1s" }}>
              <EyeFollower size="medium" />
            </div>
            <div className="absolute bottom-10 right-[25%] animate-float" style={{ animationDelay: "1.5s" }}>
              <EyeFollower size="medium" />
            </div>

            {/* Main large eye */}
            <div className="flex justify-center">
              <EyeFollower size="large" className="shadow-2xl" />
            </div>
          </div>

          {/* Hero Content */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Anemia Detection AI
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
            Advanced AI-powered analysis of eye conjunctiva to detect anemia quickly and accurately
          </p>
          <Button 
            onClick={scrollToDemo}
            size="lg"
            className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-all hover:scale-105 shadow-medium text-lg px-8 py-6"
          >
            Try AI Demo
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* About Section */}
      <div className="container mx-auto px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-card rounded-2xl p-8 md:p-12 shadow-soft backdrop-blur">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-primary">
              About Anemia Detection
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Anemia is a condition where your blood lacks enough healthy red blood cells to carry adequate oxygen to your body's tissues. It affects millions of people worldwide and can lead to fatigue, weakness, and serious health complications if left untreated.
              </p>
              <p>
                Our AI-powered tool analyzes the conjunctiva (the inner surface of the eyelid) to detect signs of anemia. The conjunctiva's color and appearance can indicate blood oxygen levels, making it a valuable diagnostic indicator.
              </p>
              <p className="text-primary font-semibold">
                This innovative approach combines medical expertise with cutting-edge artificial intelligence to provide fast, non-invasive preliminary screening for anemia.
              </p>
              <p className="text-sm text-muted-foreground/80 italic mt-6 border-l-4 border-accent pl-4">
                Note: This tool is for screening purposes only and should not replace professional medical diagnosis. Always consult with a healthcare provider for proper evaluation and treatment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
