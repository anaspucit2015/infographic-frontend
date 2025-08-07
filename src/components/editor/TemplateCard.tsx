
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TemplateSelector } from "@/components/graphics/TemplateSelector";

interface TemplateCardProps {
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
  allowedTemplates: string[];
}

export function TemplateCard({ selectedTemplate, onTemplateChange, allowedTemplates }: TemplateCardProps) {
  return (
    <Card className="shadow-lg bg-white/95 border border-slate-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold tracking-tight text-foreground">
          Template
        </CardTitle>
      </CardHeader>
      <CardContent>
        <TemplateSelector
          selectedTemplate={selectedTemplate}
          onTemplateChange={onTemplateChange}
          allowedTemplates={allowedTemplates}
        />
      </CardContent>
    </Card>
  );
}
