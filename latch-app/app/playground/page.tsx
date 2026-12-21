import CanvasViewport from "@/components/playground/CanvasViewport";
import InspectorToolbar from "@/components/playground/InspectorToolbar";
import PromptCompilerPane from "@/components/playground/PromptCompilerPane";

export default function PlaygroundPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <section className="relative">
        <CanvasViewport />
        <InspectorToolbar />
      </section>
      <PromptCompilerPane />
    </main>
  );
}
