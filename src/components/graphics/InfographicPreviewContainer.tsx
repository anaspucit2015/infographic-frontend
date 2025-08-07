
import React from "react";

interface InfographicPreviewContainerProps {
  children: React.ReactNode;
}

/**
 * Simple responsive infographic preview container.
 */
export const InfographicPreviewContainer: React.FC<InfographicPreviewContainerProps> = ({ children }) => {
  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:flex flex-1 justify-center items-center">
        {children}
      </div>
      {/* Mobile handled by EditorLayout */}
    </>
  );
};
