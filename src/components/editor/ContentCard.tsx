
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";
import { useState } from "react";

interface ContentCardProps {
  title: string;
  subtitle: string;
  bodyText: string;
  onTitleChange: (v: string) => void;
  onSubtitleChange: (v: string) => void;
  onBodyTextChange: (v: string) => void;
}

export function ContentCard({
  title,
  subtitle,
  bodyText,
  onTitleChange,
  onSubtitleChange,
  onBodyTextChange,
}: ContentCardProps) {
  const [openContentModal, setOpenContentModal] = useState(false);

  // Create a preview snippet of the body text, 2 lines max
  const bodyTextPreview = bodyText
    ? bodyText.split("\n").slice(0, 2).join(" ").slice(0, 120) +
      (bodyText.length > 120 ? "..." : "")
    : "No content added yet.";

  return (
    <Card className="shadow-lg bg-white/95 border border-slate-200 animate-fade-in">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold tracking-tight text-foreground">
          Content
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <Label htmlFor="title" className="mb-1 font-semibold">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Enter your title"
            className="mt-1 bg-white/90"
          />
        </div>
        <div>
          <Label htmlFor="subtitle" className="mb-1 font-semibold">Subtitle</Label>
          <Input
            id="subtitle"
            value={subtitle}
            onChange={(e) => onSubtitleChange(e.target.value)}
            placeholder="Enter your subtitle"
            className="mt-1 bg-white/90"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="bodyText" className="mb-1 font-semibold">Body Text</Label>
            <Dialog open={openContentModal} onOpenChange={setOpenContentModal}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Expand body text editor"
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded hover:bg-accent/70 border border-input bg-white/80 transition"
                >
                  <Maximize2 className="w-4 h-4 mr-1" />
                  Maximize
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-xl w-full">
                <DialogHeader>
                  <DialogTitle>Edit Body Text</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col pt-4 h-full">
                  <Textarea
                    id="bodyText-expanded"
                    value={bodyText}
                    onChange={e => onBodyTextChange(e.target.value)}
                    autoFocus
                    rows={20}
                    className="w-full flex-1 resize-none bg-white/95 font-mono text-base min-h-[300px]"
                    placeholder="Enter your main content with headings and bullet points"
                  />
                  <p className="text-xs text-muted-foreground mt-2 pl-1">
                    Tip: Use headings followed by colons, bullet points with -, or numbered lists.<br />The AI will automatically structure your content.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="mt-2 rounded bg-slate-50 px-3 py-2 text-sm border border-dashed border-slate-300 min-h-[44px] text-slate-700">
            {bodyTextPreview}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
