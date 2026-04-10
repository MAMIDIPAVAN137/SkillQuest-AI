"use client";

import Link from "next/link";
import { Brain, Code, Database, Globe, Hexagon, Server, Lock } from "lucide-react";
import { useSession } from "next-auth/react";

export default function Home() {
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

  const subjects = [
    {
      id: "javascript",
      name: "JavaScript",
      icon: <Hexagon className="w-8 h-8 text-yellow-400" />,
      color: "hover:text-yellow-300",
    },
    {
      id: "python",
      name: "Python",
      icon: <Brain className="w-8 h-8 text-blue-400" />,
      color: "hover:text-blue-300",
    },
    {
      id: "react",
      name: "React.js",
      icon: <Globe className="w-8 h-8 text-cyan-400" />,
      color: "hover:text-cyan-300",
    },
    {
      id: "nodejs",
      name: "Node.js",
      icon: <Server className="w-8 h-8 text-green-400" />,
      color: "hover:text-green-300",
    },
    {
      id: "typescript",
      name: "TypeScript",
      icon: <Code className="w-8 h-8 text-blue-500" />,
      color: "hover:text-blue-400",
    },
    {
      id: "mongodb",
      name: "MongoDB",
      icon: <Database className="w-8 h-8 text-emerald-500" />,
      color: "hover:text-emerald-400",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] py-12">
      <div className="text-center max-w-3xl mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-indigo-500/30 blur-[100px] rounded-full point-events-none" />
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-neo-primary">
          Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Skills</span>
        </h1>
        <p className="text-lg md:text-xl text-neo-secondary font-light max-w-2xl mx-auto">
          Take AI-powered adaptive quizzes designed to test and improve your knowledge. Complete challenges to earn your mastery certificate.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {subjects.map((subject) => (
          <Link href={`/quiz/${subject.id}`} key={subject.id} className="block group">
            <div className={`p-8 rounded-3xl neo-flat transition-all duration-300 group-hover:neo-pressed cursor-pointer ${subject.color} relative`}>
              {!isLoggedIn && (
                <div className="absolute top-4 right-4 p-2 neo-convex rounded-full">
                  <Lock className="w-4 h-4 text-rose-400" />
                </div>
              )}
              
              <div className="mb-6 w-16 h-16 flex items-center justify-center neo-convex rounded-2xl">
                {subject.icon}
              </div>
              <h2 className="text-2xl font-semibold mb-2 text-neo-primary">{subject.name}</h2>
              <p className="text-neo-secondary text-sm group-hover:text-neo-primary transition-colors">
                 {isLoggedIn ? `Test your ${subject.name} knowledge and earn your certificate.` : "Sign in to unlock this quiz level."}
              </p>
              <div className="mt-6 flex items-center text-sm font-medium text-neo-accent opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                {isLoggedIn ? "Start Quiz →" : "Sign In to Start Quiz →"}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
