
// 04/08 - Main App component with Redux integration
import { Toaster } from "@/components/ui/toaster"; // 04/08 - Import Toaster component
import { Toaster as Sonner } from "@/components/ui/sonner"; // 04/08 - Import Sonner component
import { TooltipProvider } from "@/components/ui/tooltip"; // 04/08 - Import TooltipProvider
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; // 04/08 - Import React Query
import { BrowserRouter, Routes, Route } from "react-router-dom"; // 04/08 - Import React Router
import { Provider } from 'react-redux'; // 04/08 - Import Redux Provider
import { store } from './store'; // 04/08 - Import Redux store
import { useEffect } from 'react'; // 04/08 - Import useEffect hook
import { useAppDispatch } from './store/hooks'; // 04/08 - Import Redux hooks
import { loadTemplates } from './store/slices/templateSlice'; // 04/08 - Import template actions
import { loadTemplatesFromStorage } from './services/templateService'; // 04/08 - Import template service

// 04/08 - Import page components
import Index from "./pages/Index"; // 04/08 - Import Index page
import NotFound from "./pages/NotFound"; // 04/08 - Import NotFound page
import SubscribePage from "./pages/Subscribe"; // 04/08 - Import Subscribe page
import HomePage from "./pages/Home"; // 04/08 - Import Home page
import AboutPage from "./pages/About"; // 04/08 - Import About page
import ContactPage from "./pages/Contact"; // 04/08 - Import Contact page
import InfographicCreate from "./pages/InfographicCreate"; // 04/08 - Import InfographicCreate page
import CarouselCreate from "./pages/CarouselCreate"; // 04/08 - Import CarouselCreate page
import SimpleGraphicCreate from "./pages/SimpleGraphicCreate"; // 04/08 - Import SimpleGraphicCreate page
import LoginPage from "./pages/Login"; // 04/08 - Import Login page
import SignupPage from "./pages/Signup"; // 04/08 - Import Signup page
import Dashboard from "./pages/Dashboard"; // 04/08 - Import Dashboard page

// 04/08 - Create React Query client
const queryClient = new QueryClient(); // 04/08 - Query client instance

// 04/08 - App initialization component
const AppInitializer = () => { // 04/08 - App initializer component
  // 04/08 - Get Redux dispatch function
  const dispatch = useAppDispatch(); // 04/08 - Redux dispatch

  // 04/08 - Load templates from localStorage on app start
  useEffect(() => { // 04/08 - Effect hook
    // 04/08 - Load templates from localStorage
    const savedTemplates = loadTemplatesFromStorage(); // 04/08 - Load templates
    // 04/08 - Dispatch templates to Redux store
    dispatch(loadTemplates(savedTemplates)); // 04/08 - Load into store
  }, [dispatch]); // 04/08 - Dependencies

  // 04/08 - Return null (no UI)
  return null; // 04/08 - No rendering
};

// 04/08 - Main App component
const App = () => ( // 04/08 - App component
  // 04/08 - Redux Provider wrapper
  <Provider store={store}> {/* 04/08 - Redux store provider */}
    {/* 04/08 - React Query Provider */}
    <QueryClientProvider client={queryClient}> {/* 04/08 - Query client provider */}
      {/* 04/08 - Tooltip Provider */}
      <TooltipProvider> {/* 04/08 - Tooltip provider */}
        {/* 04/08 - Toast notifications */}
        <Toaster /> {/* 04/08 - Toaster component */}
        {/* 04/08 - Sonner notifications */}
        <Sonner /> {/* 04/08 - Sonner component */}
        {/* 04/08 - App initializer for loading data */}
        <AppInitializer /> {/* 04/08 - Initialize app data */}
        {/* 04/08 - Router setup */}
        <BrowserRouter> {/* 04/08 - Browser router */}
          {/* 04/08 - Route definitions */}
          <Routes> {/* 04/08 - Routes container */}
            {/* 04/08 - Home page route */}
            <Route path="/" element={<HomePage />} /> {/* 04/08 - Home route */}
            {/* 04/08 - Create page route */}
            <Route path="/create" element={<Index />} /> {/* 04/08 - Create route */}
            {/* 04/08 - Infographic creation route */}
            <Route path="/create/infographic" element={<InfographicCreate />} /> {/* 04/08 - Infographic route */}
            {/* 04/08 - Carousel creation route */}
            <Route path="/create/carousel" element={<CarouselCreate />} /> {/* 04/08 - Carousel route */}
            {/* 04/08 - Simple graphic creation route */}
            <Route path="/create/simple-graphic" element={<SimpleGraphicCreate />} /> {/* 04/08 - Simple graphic route */}
            {/* 04/08 - Subscribe page route */}
            <Route path="/subscribe" element={<SubscribePage />} /> {/* 04/08 - Subscribe route */}
            {/* 04/08 - About page route */}
            <Route path="/about" element={<AboutPage />} /> {/* 04/08 - About route */}
            {/* 04/08 - Contact page route */}
            <Route path="/contact" element={<ContactPage />} /> {/* 04/08 - Contact route */}
            {/* 04/08 - Login page route */}
            <Route path="/login" element={<LoginPage />} /> {/* 04/08 - Login route */}
            {/* 04/08 - Signup page route */}
            <Route path="/signup" element={<SignupPage />} /> {/* 04/08 - Signup route */}
            {/* 04/08 - Dashboard page route */}
            <Route path="/dashboard" element={<Dashboard />} /> {/* 04/08 - Dashboard route */}
            {/* 04/08 - Catch-all route for 404 */}
            <Route path="*" element={<NotFound />} /> {/* 04/08 - 404 route */}
          </Routes> {/* 04/08 - End routes */}
        </BrowserRouter> {/* 04/08 - End router */}
      </TooltipProvider> {/* 04/08 - End tooltip provider */}
    </QueryClientProvider> {/* 04/08 - End query provider */}
  </Provider> /* 04/08 - End Redux provider */
);

// 04/08 - Export App component
export default App; // 04/08 - Export app
