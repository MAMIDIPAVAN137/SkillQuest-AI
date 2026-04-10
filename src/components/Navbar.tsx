"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { GraduationCap, LogIn, LogOut } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 neo-flat mb-4">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="neo-convex p-2 rounded-2xl group-hover:neo-pressed transition-all">
              <GraduationCap className="w-6 h-6 text-indigo-400" />
            </div>
            <span className="text-xl font-bold text-neo-primary">
              SkillQuest AI
            </span>
          </Link>

          <div>
            {session ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="transition-transform hover:scale-110" title="Dashboard">
                  <img
                    src={session.user?.image || ""}
                    alt="Dashboard"
                    className="w-12 h-12 rounded-full neo-flat hover:neo-pressed p-1 transition-all"
                  />
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-3 text-slate-400 hover:text-red-400 neo-btn rounded-xl group"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-indigo-300 neo-btn rounded-xl transition-all"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
