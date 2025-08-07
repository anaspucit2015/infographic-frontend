import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TemplateStatus = 'draft' | 'completed' | 'saved';
export type TemplateType = 'infographic' | 'carousel' | 'simple-graphic';

export interface Template {
  id: string;
  type: TemplateType;
  title: string;
  content: any;
  status: TemplateStatus;
  createdAt: string;
  updatedAt: string;
  userId?: string;
  viewCount?: number;
  thumbnail?: string;
}

interface TemplateState {
  templates: Template[];
  currentTemplate: Template | null;
  loading: boolean;
  error: string | null;
}

const initialState: TemplateState = {
  templates: [],
  currentTemplate: null,
  loading: false,
  error: null,
};

const templateSlice = createSlice({
  name: 'templates',
  initialState,
  reducers: {
    addTemplate: (state, action: PayloadAction<Template>) => {
      state.templates.push(action.payload);
      state.currentTemplate = action.payload;
    },
    updateTemplate: (state, action: PayloadAction<{ id: string; updates: Partial<Template> }>) => {
      const template = state.templates.find(t => t.id === action.payload.id);
      if (template) {
        Object.assign(template, action.payload.updates);
        template.updatedAt = new Date().toISOString();
      }
    },
    setCurrentTemplate: (state, action: PayloadAction<Template | null>) => {
      state.currentTemplate = action.payload;
    },
    removeTemplate: (state, action: PayloadAction<string>) => {
      state.templates = state.templates.filter(t => t.id !== action.payload);
      if (state.currentTemplate?.id === action.payload) {
        state.currentTemplate = null;
      }
    },
    loadTemplates: (state, action: PayloadAction<Template[]>) => {
      state.templates = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addTemplate,
  updateTemplate,
  setCurrentTemplate,
  removeTemplate,
  loadTemplates,
  setLoading,
  setError,
} = templateSlice.actions;

export default templateSlice.reducer;
