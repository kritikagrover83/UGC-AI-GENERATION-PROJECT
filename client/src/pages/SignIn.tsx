import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Sparkles } from "lucide-react";
import { PrimaryButton } from "../components/Buttons";
import { signInWithEmail, signUpWithEmail } from "../lib/auth";

const SignIn = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await signInWithEmail(email, password || "demo-password");
    setLoading(false);
    navigate("/my-generate");
  };

  const handleEmailSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await signUpWithEmail(name, email, password || "demo-password");
    setLoading(false);
    navigate("/my-generate");
  };

  return (
    <div className="min-h-screen px-6 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-violet-950/20 backdrop-blur-md md:p-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
            <Sparkles className="size-3.5" />
            Manual auth
          </div>

          <div className="mb-8 inline-flex rounded-full border border-white/10 bg-slate-900/60 p-1">
            <button
              type="button"
              aria-label="Switch to sign in"
              aria-pressed={mode === "signin"}
              onClick={() => setMode("signin")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                mode === "signin" ? "bg-violet-500 text-white" : "text-gray-300"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              aria-label="Switch to create account"
              aria-pressed={mode === "signup"}
              onClick={() => setMode("signup")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                mode === "signup" ? "bg-violet-500 text-white" : "text-gray-300"
              }`}
            >
              Create account
            </button>
          </div>

          <h1 className="text-4xl font-semibold md:text-5xl">
            {mode === "signin"
              ? "Sign in to create faster"
              : "Create your account"}
          </h1>
          <p className="mt-4 max-w-xl text-base text-gray-300">
            {mode === "signin"
              ? "Access your AI workspace, manage campaign drafts, and generate product visuals across every touchpoint."
              : "Create a free account and start building your UGC campaigns in minutes."}
          </p>

          <form
            onSubmit={mode === "signin" ? handleEmailLogin : handleEmailSignup}
            className="mt-10 space-y-4"
          >
            {mode === "signup" && (
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-violet-500 focus:outline-none"
                  required
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm text-gray-300">Email</label>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
                <Mail className="size-4 text-violet-300" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@brand.com"
                  className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={
                  mode === "signin"
                    ? "Enter your password"
                    : "Create a password"
                }
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-violet-500 focus:outline-none"
                required
              />
            </div>

            <PrimaryButton
              type="submit"
              className="w-full rounded-2xl py-3.5 text-base"
              disabled={loading}
            >
              {loading
                ? mode === "signin"
                  ? "Signing in..."
                  : "Creating account..."
                : mode === "signin"
                  ? "Sign in securely"
                  : "Create account"}
            </PrimaryButton>
          </form>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-violet-600/30 via-indigo-600/10 to-slate-950 p-8 md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-violet-200 uppercase tracking-[0.2em]">
                Workspace
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                Your campaign command center
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Storyboard drafts",
                value: "24",
                detail: "Saved across active campaigns",
              },
              {
                title: "Scenes generated",
                value: "68",
                detail: "This month with 3x faster turnaround",
              },
              {
                title: "Conversion lift",
                value: "+31%",
                detail: "Compared with your last UGC cycle",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{item.title}</span>
                  <span className="text-2xl font-semibold text-white">
                    {item.value}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
