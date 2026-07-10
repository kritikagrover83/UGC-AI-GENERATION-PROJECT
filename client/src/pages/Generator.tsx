import React, { useState } from "react";
import Title from "../components/Title";
import UploadZone from "../components/UploadZone";
import {
  Loader2Icon,
  RectangleVerticalIcon,
  RectangleHorizontalIcon,
  Wand2Icon,
} from "lucide-react";
import { PrimaryButton } from "../components/Buttons";

const Generator = () => {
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
    type: "product" | "model"
  ) => {
    if (e.target.files && e.target.files[0]) {
      if (type === "product") {
        setProductImage(e.target.files[0]);
      } else {
        setModelImage(e.target.files[0]);
      }
    }
  };

  const handleGenerate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setIsGenerating(true);

    console.log({
      name,
      productName,
      productDescription,
      aspectRatio,
      productImage,
      modelImage,
      userPrompt,
    });

    // API call yahan aayegi

    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen text-white p-6 md:p-12 mt-28">
  <form
    onSubmit={handleGenerate}
    className="max-w-6xl mx-auto mb-40"
  >
    <Title
      heading="Generate Your Content"
      description="Upload your product and let AI create stunning UGC images and videos."
    />

    <div className="flex gap-16 max-lg:flex-col items-start">

      {/* Left Column */}
      <div className="w-full max-w-xs flex flex-col gap-8">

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

      {/* Right Column */}

      <div className="flex-1 flex flex-col gap-6">

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium mb-2"
          >
            Project Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter project name"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm outline-none focus:border-violet-500 transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="productName"
            className="block text-sm font-medium mb-2"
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
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm outline-none focus:border-violet-500 transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="productDescription"
            className="block text-sm font-medium mb-2"
          >
            Product Description
            <span className="text-violet-400 text-xs ml-2">
              (Optional)
            </span>
          </label>

          <textarea
            id="productDescription"
            rows={4}
            value={productDescription}
            onChange={(e) =>
              setProductDescription(e.target.value)
            }
            placeholder="Describe your product..."
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm outline-none resize-none focus:border-violet-500 transition-all"
          />
        </div>

        <div>

          <label className="block text-sm font-medium mb-3">
            Aspect Ratio
          </label>

          <div className="flex gap-4">

            <RectangleVerticalIcon
              onClick={() => setAspectRatio("9:16")}
              className={`w-12 h-12 p-2 rounded-xl cursor-pointer transition-all border ${
                aspectRatio === "9:16"
                  ? "border-violet-500 bg-violet-500/20"
                  : "border-white/10 bg-white/5"
              }`}
            />

            <RectangleHorizontalIcon
              onClick={() => setAspectRatio("16:9")}
              className={`w-12 h-12 p-2 rounded-xl cursor-pointer transition-all border ${
                aspectRatio === "16:9"
                  ? "border-violet-500 bg-violet-500/20"
                  : "border-white/10 bg-white/5"
              }`}
            />

          </div>

        </div>

        <div>

          <label
            htmlFor="userPrompt"
            className="block text-sm font-medium mb-2"
          >
            User Prompt
            <span className="text-violet-400 text-xs ml-2">
              (Optional)
            </span>
          </label>

          <textarea
            id="userPrompt"
            rows={4}
            value={userPrompt}
            onChange={(e) =>
              setUserPrompt(e.target.value)
            }
            placeholder="Describe how you want the AI to generate the content..."
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm outline-none resize-none focus:border-violet-500 transition-all"
          />

        </div>
                <div className="flex justify-center pt-4">
          <PrimaryButton
            type="submit"
            disabled={isGenerating}
            className="px-10 py-3 rounded-xl disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2Icon className="size-5 animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Wand2Icon className="size-5 mr-2" />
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