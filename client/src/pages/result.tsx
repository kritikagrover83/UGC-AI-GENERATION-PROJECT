import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";

const STORAGE_KEY = "ugc-generated-projects";

const Result = () => {
  const { projectId } = useParams();

  const project = useMemo(() => {
    if (!projectId) return null;

    const projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return projects.find((item: any) => item.id === projectId) || null;
  }, [projectId]);

  if (!project) {
    return (
      <div className="mx-auto mt-32 max-w-3xl rounded-[28px] border border-white/10 bg-white/5 p-10 text-center text-white">
        <h2 className="text-2xl font-semibold">No generated result found</h2>
        <p className="mt-3 text-gray-300">
          Create a project first and generate an image to see the result here.
        </p>
        <Link
          to="/my-generate"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-3 text-sm font-medium text-white"
        >
          <ArrowLeft className="size-4" />
          Back to create
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-28 max-w-6xl px-6 pb-16 text-white">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-violet-300">
            Generated result
          </p>
          <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
            {project.name}
          </h1>
        </div>

        <Link
          to="/my-generate"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200"
        >
          <ArrowLeft className="size-4" />
          Create another
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-2xl shadow-violet-950/20">
          <img
            src={project.generatedImage}
            alt={project.productName || project.name}
            className="h-[560px] w-full object-cover"
          />
        </div>

        <div className="space-y-5 rounded-[28px] border border-white/10 bg-gradient-to-br from-violet-600/20 via-slate-900 to-slate-950 p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-violet-300">
            <Sparkles className="size-3.5" />
            Ready to publish
          </div>

          <div>
            <p className="text-sm text-gray-400">Product</p>
            <h2 className="mt-2 text-2xl font-semibold">
              {project.productName}
            </h2>
          </div>

          <div>
            <p className="text-sm text-gray-400">Description</p>
            <p className="mt-2 text-sm leading-7 text-gray-200">
              {project.productDescription ||
                "No description provided for this product."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                Aspect
              </p>
              <p className="mt-2 text-lg font-semibold">
                {project.aspectRatio}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                Status
              </p>
              <p className="mt-2 text-lg font-semibold text-emerald-300">
                {project.isGenerating ? "Generating" : "Complete"}
              </p>
            </div>
          </div>

          {project.userPrompt && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                Prompt
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-200">
                {project.userPrompt}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Result;
