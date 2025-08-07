
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { Check, Grid, BarChart3, TrendingUp, Columns2, Ruler, Layers, AlertTriangle, MapPin, Rocket } from "lucide-react";

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
  allowedTemplates?: string[];
}

const templates = [
  {
    id: 'infographic-template-1',
    name: 'Framework Grid',
    description: 'Perfect for frameworks, tips, or checklists.',
    useCase: 'Frameworks, tips, checklists',
    accent: "#4864F6",
    icon: <Grid size={20} strokeWidth={2.3} color="#4864F6" />,
  },
  {
    id: 'infographic-template-2',
    name: 'Modern Section Grid',
    description: 'Ideal for “6 ideas” or content buckets.',
    useCase: 'Ideas, buckets',
    accent: "#7BD59D",
    icon: <Columns2 size={20} strokeWidth={2.3} color="#7BD59D" />,
  },
  {
    id: 'infographic-template-3',
    name: 'Side-by-Side Comparison',
    description: 'For myth-busting, do vs. don’t, Good vs. Bad content.',
    useCase: 'Comparison, debunk',
    accent: "#F76C5E",
    icon: <Columns2 size={20} strokeWidth={2.3} color="#F76C5E" />,
  },
  {
    id: 'infographic-template-4',
    name: 'Hero Data Insight',
    description: 'Hero stat + subpoints, big bold data style.',
    useCase: 'Stats, insights',
    accent: "#3477FF",
    icon: <BarChart3 size={20} strokeWidth={2.3} color="#3477FF" />,
  },
  {
    id: 'infographic-template-5',
    name: 'Vertical Journey Map',
    description: 'Timeline with step cards for journeys and processes.',
    useCase: 'Roadmap, process',
    accent: "#7C3AED",
    icon: <TrendingUp size={20} strokeWidth={2.3} color="#7C3AED" />,
  },
  {
    id: 'infographic-template-6',
    name: 'Split Myths & Facts',
    description: 'Myth vs Fact columns with connectors and callout.',
    useCase: 'Myth-busting',
    accent: "#E73E37",
    icon: <AlertTriangle size={20} strokeWidth={2.3} color="#E73E37" />,
  },
  {
    id: 'infographic-template-7',
    name: 'Blueprint Playbook',
    description: 'Blueprint playbook style w/ grid, accents.',
    useCase: 'Playbook, frameworks',
    accent: "#2457C5",
    icon: <Ruler size={20} strokeWidth={2.3} color="#2457C5" />,
  },
  {
    id: 'infographic-template-8',
    name: 'Mosaic Insights',
    description: 'Asymmetric mosaic; “5-in-1” insights.',
    useCase: 'Trends, takeaways',
    accent: "#5A4AE3",
    icon: <Layers size={20} strokeWidth={2.3} color="#5A4AE3" />,
  },
  {
    id: 'infographic-template-9',
    name: 'Highlight Timeline',
    description: 'Vertical timeline with milestone highlights.',
    useCase: 'Case study, journey',
    accent: "#3799F9",
    icon: <MapPin size={20} strokeWidth={2.3} color="#3799F9" />,
  },
  {
    id: 'infographic-template-10',
    name: 'Stepwise Banner Showcase',
    description: 'Banner+vertical steps, product or process.',
    useCase: 'Launch, breakdown',
    accent: "#1B264F",
    icon: <Rocket size={20} strokeWidth={2.3} color="#FFD166" />,
  },
];

export const TemplateSelector = ({
  selectedTemplate,
  onTemplateChange,
  allowedTemplates
}: TemplateSelectorProps) => {
  const filteredTemplates = allowedTemplates
    ? templates.filter(t => allowedTemplates.includes(t.id))
    : templates;
  const current = filteredTemplates.find(t => t.id === selectedTemplate);

  return (
    <div className="w-full max-w-lg">
      <Select
        value={selectedTemplate || filteredTemplates[0]?.id}
        onValueChange={onTemplateChange}
      >
        <SelectTrigger className="w-full min-w-[230px] max-w-full cursor-pointer text-base text-left">
          <span className="flex items-center gap-2 text-left">
            {current && (
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white border mr-1" style={{ borderColor: current.accent + '55' }}>
                {current.icon}
              </span>
            )}
            <span className="">{current ? current.name : "Choose template..."}</span>
            {current && (
              <span
                className="ml-2 px-2 py-[2px] rounded text-xs font-semibold"
                style={{
                  background: current.accent + '12',
                  color: current.accent,
                }}
              >
                {current?.useCase}
              </span>
            )}
          </span>
        </SelectTrigger>
        <SelectContent className="max-h-96 z-50 rounded-lg shadow-2xl bg-background min-w-[300px]">
          {filteredTemplates.map((template) => (
            <SelectItem
              value={template.id}
              key={template.id}
              className="py-2 px-1 min-w-[280px] text-left"
            >
              <div className="flex flex-row items-start gap-3 text-left">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg border flex-shrink-0"
                  style={{
                    background: template.accent + '10',
                    borderColor: template.accent + '33'
                  }}>
                  {template.icon}
                </span>
                <span className="min-w-0 flex-1 flex flex-col items-start text-left">
                  <span className="font-bold text-sm text-left">{template.name}</span>
                  <span className="text-xs text-gray-500 font-medium text-left">{template.description}</span>
                </span>
                <span
                  className="ml-2 px-2 py-[2px] rounded text-xs font-semibold whitespace-nowrap"
                  style={{
                    background: template.accent + '10',
                    color: template.accent,
                  }}
                >{template.useCase}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
