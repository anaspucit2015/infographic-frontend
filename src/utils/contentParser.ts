
export interface ParsedContent {
  mainTitle: string;
  subtitle?: string;
  sections: Section[];
  keyPoints: string[];
  contentType: 'steps' | 'tips' | 'comparison' | 'list' | 'breakdown' | 'general';
}

export interface Section {
  heading: string;
  content: string[];
  type: 'main' | 'sub' | 'point';
}

export const parseUserContent = (title: string, subtitle: string, bodyText: string): ParsedContent => {
  // Extract headings and structure from body text
  const lines = bodyText.split('\n').filter(line => line.trim().length > 0);
  const sections: Section[] = [];
  const keyPoints: string[] = [];
  
  let currentSection: Section | null = null;
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Detect headings (lines that end with : or are all caps or start with numbers)
    if (isHeading(trimmedLine)) {
      if (currentSection) {
        sections.push(currentSection);
      }
      currentSection = {
        heading: cleanHeading(trimmedLine),
        content: [],
        type: 'main'
      };
    }
    // Detect bullet points or numbered lists
    else if (isBulletPoint(trimmedLine)) {
      const cleanPoint = cleanBulletPoint(trimmedLine);
      if (currentSection) {
        currentSection.content.push(cleanPoint);
      } else {
        keyPoints.push(cleanPoint);
      }
    }
    // Regular content
    else if (trimmedLine.length > 0) {
      if (currentSection) {
        currentSection.content.push(trimmedLine);
      } else {
        // If no section, treat as key points
        keyPoints.push(trimmedLine);
      }
    }
  }
  
  // Push the last section
  if (currentSection) {
    sections.push(currentSection);
  }
  
  // If no sections were found, create sections from sentences
  if (sections.length === 0 && keyPoints.length === 0) {
    const sentences = bodyText.split(/[.!?]+/).filter(s => s.trim().length > 0);
    sentences.forEach((sentence, index) => {
      if (sentence.trim().length > 0) {
        keyPoints.push(sentence.trim());
      }
    });
  }
  
  const contentType = determineContentType(title, subtitle, bodyText, sections);
  
  return {
    mainTitle: title || 'Untitled',
    subtitle: subtitle || undefined,
    sections,
    keyPoints,
    contentType
  };
};

const isHeading = (line: string): boolean => {
  return (
    line.endsWith(':') ||
    line.endsWith('?') ||
    /^\d+\.?\s/.test(line) ||
    line === line.toUpperCase() && line.length > 2 ||
    /^(step|tip|phase|part|section)\s+\d+/i.test(line) ||
    line.split(' ').length <= 4 && line.length > 3
  );
};

const cleanHeading = (line: string): string => {
  return line.replace(/[:?]+$/, '').replace(/^\d+\.?\s*/, '').trim();
};

const isBulletPoint = (line: string): boolean => {
  return /^[-•*+]\s/.test(line) || /^\d+\.?\s/.test(line) || line.startsWith('- ');
};

const cleanBulletPoint = (line: string): string => {
  return line.replace(/^[-•*+]\s*/, '').replace(/^\d+\.?\s*/, '').trim();
};

const determineContentType = (title: string, subtitle: string, bodyText: string, sections: Section[]): ParsedContent['contentType'] => {
  const fullText = `${title} ${subtitle} ${bodyText}`.toLowerCase();
  
  if (/step|guide|how to|tutorial|process/i.test(fullText)) return 'steps';
  if (/tip|advice|hack|trick|best practice/i.test(fullText)) return 'tips';
  if (/vs|versus|compared|comparison|difference/i.test(fullText)) return 'comparison';
  if (/breakdown|anatomy|structure|component/i.test(fullText)) return 'breakdown';
  if (sections.length > 0 || /list|point|item/i.test(fullText)) return 'list';
  
  return 'general';
};
