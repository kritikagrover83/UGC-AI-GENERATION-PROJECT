import { useState, useEffect } from "react";
import type { Project } from "../types";
import { dummyGenerations } from "../assets/assets";
import {
  ArrowRight,
  Flame,
  Loader2Icon,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";

const Community = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    setTimeout(() => {
      setProjects(dummyGenerations as Project[]);
      setLoading(false);
    }, 1200);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return loading ? (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2Icon className="size-7 animate-spin text-violet-400" />
    </div>
  ) : (
    <div className="min-h-screen px-6 pb-16 pt-28 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-violet-300">
                Creator community
              </p>
              <h1 className="text-3xl font-semibold md:text-5xl">
                Explore standout UGC ideas
              </h1>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-200">
              <TrendingUp className="size-4" />
              +32% average engagement this week
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { icon: Sparkles, label: "New concepts", value: "1.2k" },
              { icon: Flame, label: "Trending today", value: "89" },
              { icon: Search, label: "Campaigns saved", value: "430" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <Icon className="mb-3 size-5 text-violet-300" />
                <p className="text-sm text-gray-400">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </header>

        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              Trending community creations
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Discover what marketers and creators are shipping right now
            </p>
          </div>
          <button
            type="button"
            aria-label="Browse all community creations"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:bg-white/10"
          >
            Browse all
            <ArrowRight className="size-4" />
          </button>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              gen={project}
              setGenerations={setProjects}
              forCommunity={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
