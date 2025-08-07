
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
// Removed import of TemplateGallery
import { NavBar } from "@/components/NavBar";
import { Footer } from "react-day-picker";
import FooterPage from "@/components/Footer";

const featureList = [
  {
    title: "10 Infographic Templates",
    desc: "Modern, bold, mobile-optimized layouts tailored for LinkedIn. Easy drag-and-drop, color pickers, and easy edits.",
  },
  {
    title: "10 Carousel Templates",
    desc: "Tell your story with swipeable, high-converting carousel layouts—perfect for frameworks, lists, and stories.",
  },
  {
    title: "10 Simple Graphic Styles",
    desc: "Quote cards, stat posters, and visual callouts—each 100% customizable and export-ready.",
  },
  {
    title: "Unlimited Customization",
    desc: "Edit titles, subtitles, content, brand colors, fonts, and highlights. Every graphic stays consistent and high-impact.",
  },
  {
    title: "1-Click Export: PDF & PNG",
    desc: "Get crisp, shareable downloads. Carousels as PDF. One-pagers as PNG or PDF.",
  },
  {
    title: "Free Trial: First 5 Graphics",
    desc: "Try Li Pro free! After 5 exports, upgrade unlocked with secure payment (Stripe & local options).",
  },
];

const testimonials = [
  {
    quote:
      "Li Pro makes my posts 10X more shareable. I can create LinkedIn graphics in minutes that used to take hours in Canva.",
    author: "— Saad, B2B Coach",
  },
  {
    quote:
      "Beautiful templates and dead simple. Love the export quality for my client carousels.",
    author: "— Sana, Ghostwriter",
  },
  {
    quote:
      "Finally a tool that understands what works on LinkedIn, not just generic designs!",
    author: "— Imran, SaaS Founder",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-center px-6 pt-12 pb-10 md:pb-20 gap-12">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-black mb-5 leading-tight text-blue-950">Turn LinkedIn ideas into scroll-stopping visuals—fast.</h1>
          <p className="text-xl mb-6 text-gray-700">
            Li Pro helps creators, coaches, and B2B growth teams design high-performing carousels and infographics with zero design hassle.
          </p>
          <div className="flex gap-3">
            <Link to="/">
              <Button size="lg" className="text-lg px-8 py-4 bg-blue-800 hover:bg-blue-900 font-bold">
                Try Free Now
              </Button>
            </Link>
            <Link to="/subscribe">
              <Button variant="outline" size="lg" className="font-bold border-blue-800 text-blue-800 px-8 py-4">
                See Pricing
              </Button>
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-2 ml-1">No credit card required.</p>
        </div>
        {/* Carousel of template previews removed */}
        <div className="flex flex-wrap gap-5 justify-center" />
      </section>
      {/* Features */}
      <section id="features" className="bg-white px-6 py-10">
        <h2 className="text-3xl font-bold mb-8 text-center text-neutral-900">Everything You Need for Viral LinkedIn Content</h2>
        <ul className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {featureList.map((feature, i) => (
            <li key={i} className="bg-slate-50 border rounded-xl p-6 shadow-sm flex flex-col gap-2">
              <div className="text-lg font-bold text-blue-800">{feature.title}</div>
              <div className="text-base text-gray-700">{feature.desc}</div>
            </li>
          ))}
        </ul>
      </section>
      {/* Template Gallery removed */}
      {/* Testimonials */}
      <section className="bg-slate-50 py-8">
        <h3 className="text-2xl font-bold mb-4 text-center text-blue-900">Testimonials</h3>
        <div className="flex flex-col md:flex-row gap-7 justify-center max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <blockquote key={i} className="border-l-4 border-blue-400 pl-4 italic text-lg text-gray-700 mb-2 max-w-md">
              “{t.quote}”
              <div className="text-sm font-medium mt-1 text-blue-900">{t.author}</div>
            </blockquote>
          ))}
        </div>
      </section>
      {/* CTA footer */}
      <footer className="mt-auto text-center py-8 bg-background">
        <div className="mb-2 font-semibold">
          Ready to grow your LinkedIn with stunning visuals?
        </div>
        <Link to="/" className="inline-block">
          <Button size="lg" className="bg-blue-800 text-white hover:bg-blue-950 font-bold px-8 py-4 mt-2">
            Start Free Trial
          </Button>
        </Link>
      </footer>
      <FooterPage />
    </div>
  );
}

