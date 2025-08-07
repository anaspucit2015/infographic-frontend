
import { useGraphicEditor } from "@/hooks/useGraphicEditor";
import { EditorLayout } from "@/components/editor/EditorLayout";

export default function CreateEditorContainer({
  type,
}: { type: "infographic" | "carousel" | "simple-graphic" }) {
  const {
    currentGraphic,
    updateGraphic,
    freeTrialCount,
    subscribed,
    handleExport,
    FREE_TRIAL_LIMIT,
  } = useGraphicEditor();

  return (
    <EditorLayout
      type={type}
      currentGraphic={currentGraphic}
      updateGraphic={updateGraphic}
      freeTrialCount={freeTrialCount}
      subscribed={subscribed}
      handleExport={handleExport}
      FREE_TRIAL_LIMIT={FREE_TRIAL_LIMIT}
    />
  );
}
