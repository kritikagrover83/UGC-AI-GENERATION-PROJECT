import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Project } from "../types";

type Props = {
  gen: Project;
  setGenerations: React.Dispatch<React.SetStateAction<Project[]>>;
  forCommunity?: boolean;
};

const ProjectCard = ({
  gen,
  setGenerations,
  forCommunity = false,
}: Props) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="mb-4 break-inside-avoid">
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition group">

        {/* Preview */}
        <div
          className={`relative overflow-hidden ${
            gen.aspectRatio === "9:16"
              ? "aspect-[9/16]"
              : "aspect-video"
          }`}
        >
          {gen.generatedImage && (
            <img
              src={gen.generatedImage}
              alt={gen.productName}
              className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
                gen.generatedVideo
                  ? "group-hover:opacity-0"
                  : "group-hover:scale-105"
              }`}
            />
          )}

          {gen.generatedVideo && (
            <video
              src={gen.generatedVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition duration-500"
            />
          )}
        </div>

        {/* Details */}
        <div className="p-4">
          <h3 className="text-white font-semibold text-lg truncate">
            {gen.productName}
          </h3>

          <p className="text-gray-400 text-sm mt-2 line-clamp-2">
            {gen.productDescription}
          </p>

          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-violet-400">
              {gen.aspectRatio}
            </span>

            <button
              onClick={() => navigate(`/result/${gen.id}`)}
              className="text-sm text-violet-400 hover:text-violet-300"
            >
              View
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;