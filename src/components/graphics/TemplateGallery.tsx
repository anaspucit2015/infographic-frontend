
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const infographicTemplates = [
  {
    id: "info-1",
    label: "Great for thought leadership",
    caption: "Classic vertical breakdown with clean sections",
    image: "/infographic-placeholder-1.png",
    bg: "bg-gradient-to-br from-white to-blue-50",
    accent: "border-blue-200"
  },
  {
    id: "info-2",
    label: "Best for frameworks",
    caption: "Step-by-step process with clear callouts",
    image: "/infographic-placeholder-2.png",
    bg: "bg-gradient-to-br from-white to-yellow-50",
    accent: "border-yellow-200"
  },
  {
    id: "info-3",
    label: "Best for stat breakdowns",
    caption: "Big stat up top, then visual details underneath",
    image: "/infographic-placeholder-3.png",
    bg: "bg-gradient-to-br from-white to-teal-50",
    accent: "border-teal-200"
  },
  {
    id: "info-4",
    label: "Minimalist analysis",
    caption: "Subtle chart visuals, modern headers",
    image: "/infographic-placeholder-4.png",
    bg: "bg-gradient-to-br from-white to-slate-50",
    accent: "border-slate-200"
  },
  {
    id: "info-5",
    label: "Icon highlights",
    caption: "Ideal for quick tip lists with supporting icons",
    image: "/infographic-placeholder-5.png",
    bg: "bg-gradient-to-br from-white to-emerald-50",
    accent: "border-emerald-200"
  },
  {
    id: "info-6",
    label: "Story map",
    caption: "Journey flow with directional arrows",
    image: "/infographic-placeholder-6.png",
    bg: "bg-gradient-to-br from-white to-orange-50",
    accent: "border-orange-200"
  },
  {
    id: "info-7",
    label: "Checklist style",
    caption: "Ideal for readiness or performance checklists",
    image: "/infographic-placeholder-7.png",
    bg: "bg-gradient-to-br from-white to-green-50",
    accent: "border-green-200"
  },
  {
    id: "info-8",
    label: "Text-forward tips",
    caption: "Lots of whitespace, big readable fonts",
    image: "/infographic-placeholder-8.png",
    bg: "bg-gradient-to-br from-white to-fuchsia-50",
    accent: "border-fuchsia-200"
  },
  {
    id: "info-9",
    label: "Soft highlights",
    caption: "Gentle colored backgrounds, callout areas",
    image: "/infographic-placeholder-9.png",
    bg: "bg-gradient-to-br from-white to-pink-50",
    accent: "border-pink-200"
  },
  {
    id: "info-10",
    label: "Process visualization",
    caption: "Linear or circular diagrams for how-tos",
    image: "/infographic-placeholder-10.png",
    bg: "bg-gradient-to-br from-white to-indigo-50",
    accent: "border-indigo-200"
  },
];

const carouselTemplates = [
  {
    id: "car-1",
    label: "Best for listicles",
    caption: "Swipeable slide layout for top X lists",
    image: "/carousel-placeholder-1.png",
    bg: "bg-gradient-to-br from-white to-blue-50",
    accent: "border-blue-200"
  },
  {
    id: "car-2",
    label: "Best for storytelling",
    caption: "Big headline + context slide plus supporting points",
    image: "/carousel-placeholder-2.png",
    bg: "bg-gradient-to-br from-white to-rose-50",
    accent: "border-rose-200"
  },
  {
    id: "car-3",
    label: "Minimalist thought leadership",
    caption: "Simple title/supporting slide groups",
    image: "/carousel-placeholder-3.png",
    bg: "bg-gradient-to-br from-white to-slate-50",
    accent: "border-slate-200"
  },
  {
    id: "car-4",
    label: "Checklist carousel",
    caption: "Each slide is a bold checklist item",
    image: "/carousel-placeholder-4.png",
    bg: "bg-gradient-to-br from-white to-violet-50",
    accent: "border-violet-200"
  },
  {
    id: "car-5",
    label: "Q&A or Myth-Buster",
    caption: "Alternating color slides for questions/answers",
    image: "/carousel-placeholder-5.png",
    bg: "bg-gradient-to-br from-white to-yellow-50",
    accent: "border-yellow-200"
  },
  {
    id: "car-6",
    label: "Flow/Process Story",
    caption: "Section connectors for how-to's and guides",
    image: "/carousel-placeholder-6.png",
    bg: "bg-gradient-to-br from-white to-emerald-50",
    accent: "border-emerald-200"
  },
  {
    id: "car-7",
    label: "Framework Focus",
    caption: "Grid or quadrant visuals for frameworks",
    image: "/carousel-placeholder-7.png",
    bg: "bg-gradient-to-br from-white to-pink-50",
    accent: "border-pink-200"
  },
  {
    id: "car-8",
    label: "Quote-driven",
    caption: "Large quote sections, premium feel",
    image: "/carousel-placeholder-8.png",
    bg: "bg-gradient-to-br from-white to-indigo-50",
    accent: "border-indigo-200"
  },
  {
    id: "car-9",
    label: "Stats with Visuals",
    caption: "Slides mix big numbers + icons/graphics",
    image: "/carousel-placeholder-9.png",
    bg: "bg-gradient-to-br from-white to-teal-50",
    accent: "border-teal-200"
  },
  {
    id: "car-10",
    label: "Tips sequence",
    caption: "Each tip gets a slide, modern numbered look",
    image: "/carousel-placeholder-10.png",
    bg: "bg-gradient-to-br from-white to-fuchsia-50",
    accent: "border-fuchsia-200"
  },
];

const simpleTemplates = [
  {
    id: "sg-1",
    label: "Best for bold quotes",
    caption: "Large text, strong color background",
    image: "/simple-graphic-placeholder-1.png",
    bg: "bg-gradient-to-br from-white to-amber-50",
    accent: "border-amber-200"
  },
  {
    id: "sg-2",
    label: "Best for personal insights",
    caption: "Photo + text side-by-side",
    image: "/simple-graphic-placeholder-2.png",
    bg: "bg-gradient-to-br from-white to-emerald-50",
    accent: "border-emerald-200"
  },
  {
    id: "sg-3",
    label: "Best for quick stats",
    caption: "Huge number, then context beneath",
    image: "/simple-graphic-placeholder-3.png",
    bg: "bg-gradient-to-br from-white to-blue-50",
    accent: "border-blue-200"
  },
  {
    id: "sg-4",
    label: "Best for punchy reminders",
    caption: "Big title, action CTA footer",
    image: "/simple-graphic-placeholder-4.png",
    bg: "bg-gradient-to-br from-white to-rose-50",
    accent: "border-rose-200"
  },
  {
    id: "sg-5",
    label: "Best for save-worthy tips",
    caption: "Tip icon on left, tip text on right",
    image: "/simple-graphic-placeholder-5.png",
    bg: "bg-gradient-to-br from-white to-yellow-50",
    accent: "border-yellow-200"
  },
  {
    id: "sg-6",
    label: "Best for creator handles",
    caption: "Bottom-corner handle + logo spot",
    image: "/simple-graphic-placeholder-6.png",
    bg: "bg-gradient-to-br from-white to-indigo-50",
    accent: "border-indigo-200"
  },
  {
    id: "sg-7",
    label: "Best for stat overlays",
    caption: "Photo background with color overlay",
    image: "/simple-graphic-placeholder-7.png",
    bg: "bg-gradient-to-br from-white to-green-50",
    accent: "border-green-200"
  },
  {
    id: "sg-8",
    label: "Best for DMs/Inbox",
    caption: "Chat bubble style, bold colors",
    image: "/simple-graphic-placeholder-8.png",
    bg: "bg-gradient-to-br from-white to-pink-50",
    accent: "border-pink-200"
  },
  {
    id: "sg-9",
    label: "Best for testimonials",
    caption: "Simple layout with quoted area",
    image: "/simple-graphic-placeholder-9.png",
    bg: "bg-gradient-to-br from-white to-slate-50",
    accent: "border-slate-200"
  },
  {
    id: "sg-10",
    label: "Best for swipe graphics",
    caption: "Subtle arrow, headline, and spaced out text",
    image: "/simple-graphic-placeholder-10.png",
    bg: "bg-gradient-to-br from-white to-fuchsia-50",
    accent: "border-fuchsia-200"
  },
];

// Use static placeholder images or color blocks as needed.

function TemplatePreview({ template, width, height }: { template: any, width: number, height: number }) {
  return (
    <div className={`rounded-2xl ${template.bg} ${template.accent} border shadow group transition-all hover:scale-105`} style={{ width, height }}>
      <div className="flex flex-col h-full p-3">
        <div className="flex-1 flex items-center justify-center relative">
          {/* Placeholder for actual template preview */}
          <div className="rounded-xl w-full h-40 bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center">
            <span className="font-extrabold text-xl text-slate-400 select-none">{template.id.toUpperCase()}</span>
          </div>
        </div>
        <div className="mt-2 text-left">
          <Badge className="mb-1">{template.label}</Badge>
          <div className="text-sm text-muted-foreground">{template.caption}</div>
        </div>
      </div>
    </div>
  );
}

export function TemplateGallery() {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-extrabold text-blue-900 mb-6 text-center">Template Gallery</h2>
      <div className="mb-10">
        <h3 className="text-xl font-bold mb-2 text-blue-800">Infographic Templates</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {infographicTemplates.map(tpl => (
            <TemplatePreview key={tpl.id} template={tpl} width={180} height={250} />
          ))}
        </div>
      </div>
      <div className="mb-10">
        <h3 className="text-xl font-bold mb-2 text-blue-800">Carousel Templates</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {carouselTemplates.map(tpl => (
            <TemplatePreview key={tpl.id} template={tpl} width={180} height={250} />
          ))}
        </div>
      </div>
      <div className="">
        <h3 className="text-xl font-bold mb-2 text-blue-800">One-Page Graphic Templates</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {simpleTemplates.map(tpl => (
            <TemplatePreview key={tpl.id} template={tpl} width={140} height={140} />
          ))}
        </div>
      </div>
    </section>
  );
}
