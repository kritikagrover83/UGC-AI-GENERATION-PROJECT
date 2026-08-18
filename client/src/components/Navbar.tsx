import { MenuIcon, XIcon } from "lucide-react";
import { PrimaryButton } from "./Buttons";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { getStoredSession, signOut } from "../lib/auth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const session = useMemo(() => getStoredSession(), []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Create", href: "/my-generate" },
    { name: "Community", href: "/community" },
    { name: "Plans", href: "/plans" },
  ];

  const handleSignOut = () => {
    signOut();
    navigate("/signin");
  };

  return (
    <motion.nav
      className="fixed top-5 left-0 right-0 z-50 px-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md border border-white/4 rounded-2xl p-3">
        <Link to="/" onClick={() => scrollTo(0, 0)}>
          <img src={assets.logo} alt="logo" className="h-8" />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <Link
              onClick={() => scrollTo(0, 0)}
              to={link.href}
              key={link.name}
              className="hover:text-white transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {session ? (
            <>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-200">
                <img
                  src={
                    session.user.avatar ||
                    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                  }
                  alt={session.user.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span>{session.user.name}</span>
              </div>
              <button
                type="button"
                aria-label="Sign out"
                onClick={handleSignOut}
                className="text-sm font-medium text-gray-300 hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Sign out
              </button>
            </>
          ) : null}
          <PrimaryButton
            onClick={() => navigate(session ? "/my-generate" : "/signin")}
            className="max-sm:text-xs hidden sm:inline-block"
          >
            {session ? "Create" : "Get Started"}
          </PrimaryButton>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <MenuIcon className="size-6" />
        </button>
      </div>
      <div
        id="mobile-navigation"
        className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 bg-black/40 backdrop-blur-md z-50 transition-all duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {navLinks.map((link) => (
          <Link key={link.name} to={link.href} onClick={() => setIsOpen(false)}>
            {link.name}
          </Link>
        ))}

        {session ? (
          <>
            <div className="flex items-center gap-3 text-sm text-gray-200">
              <img
                src={
                  session.user.avatar ||
                  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                }
                alt={session.user.name}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span>{session.user.name}</span>
            </div>
            <button
              type="button"
              aria-label="Sign out"
              onClick={() => {
                setIsOpen(false);
                handleSignOut();
              }}
              className="font-medium text-gray-300 hover:text-white transition"
            >
              Sign out
            </button>
          </>
        ) : null}
        <PrimaryButton
          onClick={() => {
            setIsOpen(false);
            navigate(session ? "/my-generate" : "/signin");
          }}
        >
          {" "}
          {session ? "Create" : "Get Started"}{" "}
        </PrimaryButton>

        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
          className="rounded-md bg-white p-2 text-gray-800 ring-white active:ring-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <XIcon />
        </button>
      </div>
    </motion.nav>
  );
}
