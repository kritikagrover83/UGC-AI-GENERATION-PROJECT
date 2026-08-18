import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Title from "../components/Title";
import UploadZone from "../components/UploadZone";
import {
  Loader2Icon,
  RectangleVerticalIcon,
  RectangleHorizontalIcon,
  Wand2Icon,
} from "lucide-react";
import { PrimaryButton } from "../components/Buttons";

const STORAGE_KEY = "ugc-generated-projects";

const Generator = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [aspectRatio, setAspectRatio] = useState("9:16");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [modelImage, setModelImage] = useState<File | null>(null);
  const [userPrompt, setUserPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "product" | "model",
  ) => {
    if (e.target.files && e.target.files[0]) {
      if (type === "product") {
        setProductImage(e.target.files[0]);
      } else {
        setModelImage(e.target.files[0]);
      }
    }
  };

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsGenerating(true);

    const projectId = `ugc-${Date.now()}`;
    const previewImage =
      (productImage && URL.createObjectURL(productImage)) ||
      (modelImage && URL.createObjectURL(modelImage)) ||
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80";

    const project = {
      id: projectId,
      name: name.trim() || "Untitled Campaign",
      productName: productName.trim(),
      productDescription: productDescription.trim(),
      aspectRatio,
      userPrompt: userPrompt.trim(),
      generatedImage: previewImage,
      isGenerating: true,
      isPublished: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      uploadedImages: [previewImage],
    };

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    localStorage.setItem(STORAGE_KEY, JSON.stringify([project, ...existing]));

    setTimeout(() => {
      const savedProjects = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]",
      );
      const updatedProjects = savedProjects.map((item: any) =>
        item.id === projectId ? { ...item, isGenerating: false } : item,
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));
      setIsGenerating(false);
      navigate(`/result/${projectId}`);
    }, 1800);
  };

  return (
    <div className="min-h-screen p-6 text-white md:p-12 mt-28">
      <form onSubmit={handleGenerate} className="mx-auto mb-40 max-w-6xl">
        <Title
          heading="Generate Your Content"
          description="Upload your product and let AI create stunning UGC images and videos."
        />

        <div className="flex items-start gap-16 max-lg:flex-col">
          <div className="flex w-full max-w-xs flex-col gap-8">
            <UploadZone
              label="Product Image"
              file={productImage}
              onClear={() => setProductImage(null)}
              onChange={(e) => handleFileChange(e, "product")}
            />

            <UploadZone
              label="Model Image"
              file={modelImage}
              onClear={() => setModelImage(null)}
              onChange={(e) => handleFileChange(e, "model")}
            />
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Project Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter project name"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500"
              />
            </div>

            <div>
              <label
                htmlFor="productName"
                className="mb-2 block text-sm font-medium"
              >
                Product Name
              </label>

              <input
                id="productName"
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter product name"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500"
              />
            </div>

            <div>
              <label
                htmlFor="productDescription"
                className="mb-2 block text-sm font-medium"
              >
                Product Description
                <span className="ml-2 text-xs text-violet-400">(Optional)</span>
              </label>

              <textarea
                id="productDescription"
                rows={4}
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                placeholder="Describe your product..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium">
                Aspect Ratio
              </label>

              <div className="flex gap-4">
                <button
                  type="button"
                  aria-label="Use portrait aspect ratio"
                  aria-pressed={aspectRatio === "9:16"}
                  onClick={() => setAspectRatio("9:16")}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border p-2 transition-all ${
                    aspectRatio === "9:16"
                      ? "border-violet-500 bg-violet-500/20"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <RectangleVerticalIcon className="h-6 w-6" />
                </button>

                <button
                  type="button"
                  aria-label="Use landscape aspect ratio"
                  aria-pressed={aspectRatio === "16:9"}
                  onClick={() => setAspectRatio("16:9")}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border p-2 transition-all ${
                    aspectRatio === "16:9"
                      ? "border-violet-500 bg-violet-500/20"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <RectangleHorizontalIcon className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="userPrompt"
                className="mb-2 block text-sm font-medium"
              >
                User Prompt
                <span className="ml-2 text-xs text-violet-400">(Optional)</span>
              </label>

              <textarea
                id="userPrompt"
                rows={4}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Describe how you want the AI to generate the content..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500"
              />
            </div>

            <div className="flex justify-center pt-4">
              <PrimaryButton
                type="submit"
                disabled={isGenerating}
                className="rounded-xl px-10 py-3 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isGenerating ? (
                  <>
                    <Loader2Icon className="mr-2 size-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2Icon className="mr-2 size-5" />
                    Generate Image
                  </>
                )}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Generator;
