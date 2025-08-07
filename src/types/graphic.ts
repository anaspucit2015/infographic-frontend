
export interface GraphicContent {
  title: string;
  subtitle?: string;
  bodyText: string;
  template: string;
  backgroundColor?: string;
  accentColor?: string;
  fonts?: {
    heading?: string;
    subtitle?: string;
    section?: string;
    body?: string;
  };
}
