import { configureStore } from '@reduxjs/toolkit';
import templateReducer from './slices/templateSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    templates: templateReducer,
    auth: authReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;