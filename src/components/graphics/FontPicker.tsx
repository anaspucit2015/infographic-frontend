
import { Label } from "@/components/ui/label";
import { FONT_OPTIONS, DEFAULT_FONTS, fontToCSS } from "@/utils/infographicStyles";

interface FontPickerProps {
  fonts: {
    heading?: string;
    subtitle?: string;
    section?: string;
    body?: string;
  };
  updateFonts: (updates: Partial<FontPickerProps["fonts"]>) => void;
}

export const FontPicker = ({ fonts, updateFonts }: FontPickerProps) => {
  const renderFontPicker = (
    label: string,
    key: keyof typeof FONT_OPTIONS & keyof FontPickerProps["fonts"]
  ) => (
    <div>
      <Label htmlFor={`font-${key}`}>{label}</Label>
      <select
        id={`font-${key}`}
        value={fonts?.[key]}
        className="block w-full rounded px-3 py-2 border mt-1"
        style={{ fontFamily: fontToCSS(fonts?.[key] || DEFAULT_FONTS[key]) }}
        onChange={(e) => {
          const f = { ...(fonts || {}) };
          f[key] = e.target.value;
          updateFonts(f);
        }}
      >
        {FONT_OPTIONS[key].map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            style={{ fontFamily: fontToCSS(opt.value) }}
          >
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="space-y-3">
      {renderFontPicker("Heading Font", "heading")}
      {renderFontPicker("Subtitle Font", "subtitle")}
      {renderFontPicker("Section Title Font", "section")}
      {renderFontPicker("Body Font", "body")}
    </div>
  );
};
