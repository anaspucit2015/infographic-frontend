
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { FontPicker } from "@/components/graphics/FontPicker";

interface FontCardProps {
  fonts: {
    heading?: string;
    subtitle?: string;
    section?: string;
    body?: string;
  };
  updateFonts: (fonts: FontCardProps["fonts"]) => void;
}

export function FontCard({ fonts, updateFonts }: FontCardProps) {
  return (
    <Card className="shadow-lg bg-white/95 border border-slate-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold tracking-tight text-foreground">
          Fonts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <FontPicker
          fonts={fonts}
          updateFonts={updateFonts}
        />
      </CardContent>
    </Card>
  );
}
