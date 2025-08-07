// 04/08 - Template service for localStorage operations
import { Template } from '../store/slices/templateSlice'; // 04/08 - Import template type

// 04/08 - LocalStorage key for templates
const TEMPLATES_STORAGE_KEY = 'li_pro_templates'; // 04/08 - Storage key

// 04/08 - Save templates to localStorage
export const saveTemplatesToStorage = (templates: Template[]): void => { // 04/08 - Save templates function
  try { // 04/08 - Try to save
    // 04/08 - Convert templates to JSON string
    const templatesJson = JSON.stringify(templates); // 04/08 - Stringify templates
    // 04/08 - Save to localStorage
    localStorage.setItem(TEMPLATES_STORAGE_KEY, templatesJson); // 04/08 - Set in storage
  } catch (error) { // 04/08 - Catch errors
    // 04/08 - Log error if storage fails
    console.error('Failed to save templates to localStorage:', error); // 04/08 - Log error
  }
};

// 04/08 - Load templates from localStorage
export const loadTemplatesFromStorage = (): Template[] => { // 04/08 - Load templates function
  try { // 04/08 - Try to load
    // 04/08 - Get templates from localStorage
    const templatesJson = localStorage.getItem(TEMPLATES_STORAGE_KEY); // 04/08 - Get from storage
    // 04/08 - Check if templates exist
    if (templatesJson) { // 04/08 - Check if exists
      // 04/08 - Parse JSON and return templates
      return JSON.parse(templatesJson); // 04/08 - Parse and return
    }
    // 04/08 - Return empty array if no templates
    return []; // 04/08 - Empty array
  } catch (error) { // 04/08 - Catch errors
    // 04/08 - Log error if loading fails
    console.error('Failed to load templates from localStorage:', error); // 04/08 - Log error
    // 04/08 - Return empty array on error
    return []; // 04/08 - Empty array
  }
};

// 04/08 - Generate unique template ID
export const generateTemplateId = (): string => { // 04/08 - Generate ID function
  // 04/08 - Generate timestamp-based ID
  return `template_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`; // 04/08 - Unique ID
};

// 04/08 - Create new template object
export const createNewTemplate = ( // 04/08 - Create template function
  type: Template['type'], // 04/08 - Template type
  title: string, // 04/08 - Template title
  content: any, // 04/08 - Template content
  userId?: string // 04/08 - User ID (optional)
): Template => { // 04/08 - Return template
  // 04/08 - Get current timestamp
  const now = new Date().toISOString(); // 04/08 - Current time
  // 04/08 - Create template object
  return { // 04/08 - Template object
    // 04/08 - Generate unique ID
    id: generateTemplateId(), // 04/08 - Unique ID
    // 04/08 - Set template type
    type, // 04/08 - Template type
    // 04/08 - Set template title
    title, // 04/08 - Template title
    // 04/08 - Set template content
    content, // 04/08 - Template content
    // 04/08 - Set initial status as draft
    status: 'draft', // 04/08 - Draft status
    // 04/08 - Set creation timestamp
    createdAt: now, // 04/08 - Created time
    // 04/08 - Set update timestamp
    updatedAt: now, // 04/08 - Updated time
    // 04/08 - Set user ID if provided
    userId, // 04/08 - User ID
    // 04/08 - Initialize view count
    viewCount: 0, // 04/08 - Zero views
  };
};

// 04/08 - Update template status
export const updateTemplateStatus = ( // 04/08 - Update status function
  template: Template, // 04/08 - Template to update
  status: Template['status'] // 04/08 - New status
): Template => { // 04/08 - Return updated template
  // 04/08 - Return updated template
  return { // 04/08 - Updated template
    // 04/08 - Spread existing template
    ...template, // 04/08 - Existing properties
    // 04/08 - Update status
    status, // 04/08 - New status
    // 04/08 - Update timestamp
    updatedAt: new Date().toISOString(), // 04/08 - Update time
  };
};

// 04/08 - Get templates by user ID
export const getTemplatesByUserId = ( // 04/08 - Get user templates function
  templates: Template[], // 04/08 - All templates
  userId: string // 04/08 - User ID
): Template[] => { // 04/08 - Return user templates
  // 04/08 - Filter templates by user ID
  return templates.filter(template => template.userId === userId); // 04/08 - Filter by user
};

// 04/08 - Get templates by status
export const getTemplatesByStatus = ( // 04/08 - Get templates by status function
  templates: Template[], // 04/08 - All templates
  status: Template['status'] // 04/08 - Status to filter
): Template[] => { // 04/08 - Return filtered templates
  // 04/08 - Filter templates by status
  return templates.filter(template => template.status === status); // 04/08 - Filter by status
};

// 04/08 - Get templates by type
export const getTemplatesByType = ( // 04/08 - Get templates by type function
  templates: Template[], // 04/08 - All templates
  type: Template['type'] // 04/08 - Type to filter
): Template[] => { // 04/08 - Return filtered templates
  // 04/08 - Filter templates by type
  return templates.filter(template => template.type === type); // 04/08 - Filter by type
}; 