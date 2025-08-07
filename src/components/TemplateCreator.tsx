// 04/08 - Template Creator component for Redux integration demo
import React, { useState } from 'react'; // 04/08 - Import React hooks
import { useNavigate } from 'react-router-dom'; // 04/08 - Import router hook
import { useAppDispatch, useAppSelector } from '@/store/hooks'; // 04/08 - Import Redux hooks
import { addTemplate, updateTemplate } from '@/store/slices/templateSlice'; // 04/08 - Import template actions
import { createNewTemplate, updateTemplateStatus, saveTemplatesToStorage } from '@/services/templateService'; // 04/08 - Import template service
import { useAuth } from '@/hooks/useAuth'; // 04/08 - Import auth hook
import { Template, TemplateType } from '@/store/slices/templateSlice'; // 04/08 - Import template types

// 04/08 - Template Creator component props
interface TemplateCreatorProps { // 04/08 - Props interface
  // 04/08 - Template type to create
  type: TemplateType; // 04/08 - Template type
  // 04/08 - On complete callback
  onComplete?: (template: Template) => void; // 04/08 - Completion callback
}

// 04/08 - Template Creator component
export const TemplateCreator: React.FC<TemplateCreatorProps> = ({ type, onComplete }) => { // 04/08 - Component definition
  // 04/08 - Router navigation hook
  const navigate = useNavigate(); // 04/08 - Navigation function
  // 04/08 - Authentication hook
  const { user, isAuthenticated } = useAuth(); // 04/08 - Auth state
  // 04/08 - Redux dispatch hook
  const dispatch = useAppDispatch(); // 04/08 - Redux dispatch
  // 04/08 - Get templates from Redux store
  const { templates } = useAppSelector(state => state.templates); // 04/08 - Templates state
  
  // 04/08 - Form state for template creation
  const [title, setTitle] = useState(''); // 04/08 - Template title
  const [content, setContent] = useState(''); // 04/08 - Template content
  const [isCreating, setIsCreating] = useState(false); // 04/08 - Creating state

  // 04/08 - Handle template creation
  const handleCreateTemplate = () => { // 04/08 - Create template function
    // 04/08 - Check if user is authenticated
    if (!isAuthenticated) { // 04/08 - Check auth status
      // 04/08 - Redirect to login with return path
      navigate('/login', { state: { returnTo: '/dashboard' } }); // 04/08 - Redirect to login
      return; // 04/08 - Exit function
    }

    // 04/08 - Validate form inputs
    if (!title.trim() || !content.trim()) { // 04/08 - Check required fields
      alert('Please fill in all fields'); // 04/08 - Show validation error
      return; // 04/08 - Exit function
    }

    // 04/08 - Set creating state
    setIsCreating(true); // 04/08 - Start creating

    try { // 04/08 - Try to create template
      // 04/08 - Create template content object
      const templateContent = { // 04/08 - Content object
        title: title, // 04/08 - Template title
        content: content, // 04/08 - Template content
        type: type, // 04/08 - Template type
        createdAt: new Date().toISOString(), // 04/08 - Creation time
      }; // 04/08 - End content object

      // 04/08 - Create new template object
      const newTemplate = createNewTemplate( // 04/08 - Create template
        type, // 04/08 - Template type
        title, // 04/08 - Template title
        templateContent, // 04/08 - Template content
        user?.id // 04/08 - User ID
      ); // 04/08 - End create template

      // 04/08 - Update template status to completed
      const completedTemplate = updateTemplateStatus(newTemplate, 'completed'); // 04/08 - Update status

      // 04/08 - Add template to Redux store
      dispatch(addTemplate(completedTemplate)); // 04/08 - Add to store

      // 04/08 - Save templates to localStorage
      const updatedTemplates = [...templates, completedTemplate]; // 04/08 - Updated templates array
      saveTemplatesToStorage(updatedTemplates); // 04/08 - Save to storage

      // 04/08 - Call completion callback if provided
      if (onComplete) { // 04/08 - Check if callback exists
        onComplete(completedTemplate); // 04/08 - Call callback
      } // 04/08 - End callback check

      // 04/08 - Show success message
      alert('Template created successfully!'); // 04/08 - Success message

      // 04/08 - Navigate to dashboard
      navigate('/dashboard'); // 04/08 - Go to dashboard

    } catch (error) { // 04/08 - Catch errors
      // 04/08 - Log error
      console.error('Error creating template:', error); // 04/08 - Log error
      // 04/08 - Show error message
      alert('Error creating template. Please try again.'); // 04/08 - Error message
    } finally { // 04/08 - Finally block
      // 04/08 - Reset creating state
      setIsCreating(false); // 04/08 - Stop creating
    } // 04/08 - End try-catch
  }; // 04/08 - End create function

  // 04/08 - Handle export template
  const handleExportTemplate = () => { // 04/08 - Export function
    // 04/08 - Check if user is authenticated
    if (!isAuthenticated) { // 04/08 - Check auth status
      // 04/08 - Redirect to login with return path
      navigate('/login', { state: { returnTo: '/dashboard' } }); // 04/08 - Redirect to login
      return; // 04/08 - Exit function
    }

    // 04/08 - Show export message (demo only)
    alert('Template exported successfully! (Demo - would send to backend in production)'); // 04/08 - Export message
  }; // 04/08 - End export function

  // 04/08 - Render component
  return ( // 04/08 - Return JSX
    <div className="max-w-2xl mx-auto p-6"> {/* 04/08 - Container */}
      <div className="bg-white rounded-lg shadow-md p-6"> {/* 04/08 - Card container */}
        <h2 className="text-2xl font-bold mb-6">Create {type} Template</h2> {/* 04/08 - Title */}
        
        {/* 04/08 - Template form */}
        <div className="space-y-4"> {/* 04/08 - Form container */}
          {/* 04/08 - Title input */}
          <div> {/* 04/08 - Title field */}
            <label className="block text-sm font-medium text-gray-700 mb-2"> {/* 04/08 - Label */}
              Template Title {/* 04/08 - Label text */}
            </label> {/* 04/08 - End label */}
            <input {/* 04/08 - Title input */}
              type="text" {/* 04/08 - Input type */}
              value={title} {/* 04/08 - Input value */}
              onChange={(e) => setTitle(e.target.value)} {/* 04/08 - Change handler */}
              placeholder="Enter template title" {/* 04/08 - Placeholder */}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" {/* 04/08 - Input styles */}
            /> {/* 04/08 - End input */}
          </div> {/* 04/08 - End title field */}

          {/* 04/08 - Content input */}
          <div> {/* 04/08 - Content field */}
            <label className="block text-sm font-medium text-gray-700 mb-2"> {/* 04/08 - Label */}
              Template Content {/* 04/08 - Label text */}
            </label> {/* 04/08 - End label */}
            <textarea {/* 04/08 - Content textarea */}
              value={content} {/* 04/08 - Textarea value */}
              onChange={(e) => setContent(e.target.value)} {/* 04/08 - Change handler */}
              placeholder="Enter template content" {/* 04/08 - Placeholder */}
              rows={6} {/* 04/08 - Textarea rows */}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" {/* 04/08 - Textarea styles */}
            /> {/* 04/08 - End textarea */}
          </div> {/* 04/08 - End content field */}
        </div> {/* 04/08 - End form container */}

        {/* 04/08 - Action buttons */}
        <div className="flex gap-4 mt-6"> {/* 04/08 - Buttons container */}
          {/* 04/08 - Create button */}
          <button {/* 04/08 - Create button */}
            onClick={handleCreateTemplate} {/* 04/08 - Click handler */}
            disabled={isCreating} {/* 04/08 - Disabled state */}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50" {/* 04/08 - Button styles */}
          > {/* 04/08 - Button content */}
            {isCreating ? 'Creating...' : 'Create Template'} {/* 04/08 - Button text */}
          </button> {/* 04/08 - End create button */}

          {/* 04/08 - Export button */}
          <button {/* 04/08 - Export button */}
            onClick={handleExportTemplate} {/* 04/08 - Click handler */}
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors" {/* 04/08 - Button styles */}
          > {/* 04/08 - Button content */}
            Export Template {/* 04/08 - Button text */}
          </button> {/* 04/08 - End export button */}

          {/* 04/08 - Cancel button */}
          <button {/* 04/08 - Cancel button */}
            onClick={() => navigate('/dashboard')} {/* 04/08 - Click handler */}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors" {/* 04/08 - Button styles */}
          > {/* 04/08 - Button content */}
            Cancel {/* 04/08 - Button text */}
          </button> {/* 04/08 - End cancel button */}
        </div> {/* 04/08 - End buttons container */}

        {/* 04/08 - Authentication notice */}
        {!isAuthenticated && ( // 04/08 - Show if not authenticated
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg"> {/* 04/08 - Notice container */}
            <p className="text-yellow-800 text-sm"> {/* 04/08 - Notice text */}
              ⚠️ You need to be logged in to create and export templates. {/* 04/08 - Warning message */}
            </p> {/* 04/08 - End notice text */}
          </div> /* 04/08 - End notice container */
        )} {/* 04/08 - End authentication check */}
      </div> {/* 04/08 - End card container */}
    </div> /* 04/08 - End container */
  ); // 04/08 - End return
}; // 04/08 - End component

// 04/08 - Export component
export default TemplateCreator; // 04/08 - Default export 