
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface DesignCardProps {
  backgroundColor: string;
  accentColor: string;
  onBackgroundColorChange: (v: string) => void;
  onAccentColorChange: (v: string) => void;
}

export function DesignCard({
  backgroundColor,
  accentColor,
  onBackgroundColorChange,
  onAccentColorChange,
}: DesignCardProps) {
  return (
    <Card className="shadow-lg bg-white/95 border border-slate-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold tracking-tight text-foreground">
          Design
        </CardTitle>
      </CardHeader>
      {/* Align pickers horizontally with flex row and add descriptions */}
      <CardContent>
        <div className="flex flex-row gap-6">
          <div className="flex flex-col items-start">
            <Label htmlFor="backgroundColor" className="mb-1 font-semibold">
              Background
            </Label>
            <Input
              id="backgroundColor"
              type="color"
              value={backgroundColor}
              onChange={(e) => onBackgroundColorChange(e.target.value)}
              className="h-8 w-12 p-0 bg-transparent border border-slate-300 rounded-md shadow-md"
            />
            <span className="text-xs text-gray-500 mt-1">Applies to overall graphic background</span>
          </div>
          <div className="flex flex-col items-start">
            <Label htmlFor="accentColor" className="mb-1 font-semibold">
              Accent
            </Label>
            <Input
              id="accentColor"
              type="color"
              value={accentColor}
              onChange={(e) => onAccentColorChange(e.target.value)}
              className="h-8 w-12 p-0 bg-transparent border border-slate-300 rounded-md shadow-md"
              style={{ boxShadow: `0 0 0 2px ${accentColor}55` }}
            />
            <span className="text-xs text-gray-500 mt-1">
              Used for highlights, borders, section accents in infographic
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
