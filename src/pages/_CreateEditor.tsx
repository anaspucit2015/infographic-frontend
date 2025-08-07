import CreateEditorContainer from "@/containers/CreateEditorContainer";

export default function CreateEditor({
  type,
}: { type: "infographic" | "carousel" | "simple-graphic" }) {
  return <CreateEditorContainer type={type} />;
}
