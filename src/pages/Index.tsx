
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavBar } from "@/components/NavBar";
import { ArrowRight } from "lucide-react";
import FooterPage from "@/components/Footer";

const CREATE_OPTIONS = [
  {
    name: "Infographic",
    description: "Multi-section overview (1080×1350px)",
    route: "/create/infographic",
    color: "bg-blue-50 text-blue-900",
    iconColor: "text-blue-500",
  },
  {
    name: "Carousel",
    description: "Multi-slide storytelling (1080×1350px)",
    route: "/create/carousel",
    color: "bg-purple-50 text-purple-900",
    iconColor: "text-purple-500",
  },
  {
    name: "Simple Graphic",
    description: "One quote, stat, or tip (1200×1200px)",
    route: "/create/simple-graphic",
    color: "bg-yellow-50 text-yellow-900",
    iconColor: "text-yellow-500",
  },
];

export default function CreateLandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center pt-12 pb-20 px-2 md:px-0">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-6 text-blue-900 tracking-tight">
          What do you want to create?
        </h1>
        {/* Make container wider and ensure option boxes fit all content */}
        <div className="flex flex-col gap-5 w-full max-w-xl min-w-[340px] md:min-w-[420px]">
          {CREATE_OPTIONS.map(option => (
            <Button
              key={option.name}
              size="lg"
              className={`group flex items-center justify-between px-8 py-6 rounded-2xl ${option.color} shadow-sm hover:shadow-md hover:scale-[1.025] transition-all border-0`}
              onClick={() => navigate(option.route)}
              variant="ghost"
              style={{
                minHeight: 76,
                minWidth: 0,
                width: "100%",
                // Responsive width for larger screens
                maxWidth: "100%",
              }}
            >
              <div className="flex flex-col text-left">
                <span className="font-semibold text-lg mb-0.5">{option.name}</span>
                <span className="text-sm text-muted-foreground font-normal">{option.description}</span>
              </div>
              <ArrowRight
                className={`ml-8 opacity-70 group-hover:opacity-100 transition ${option.iconColor}`}
                size={30}
                strokeWidth={2.2}
              />
            </Button>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  );
}
