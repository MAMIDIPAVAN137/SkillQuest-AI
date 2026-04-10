import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import { User } from "@/models/User";
import Link from "next/link";
import { Trophy, ArrowLeft, Target, BookOpen, Sun, Moon } from "lucide-react";
import DownloadCertButton from "@/components/DownloadCertButton";
import ThemeToggle from "@/components/ThemeToggle";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session || !session.user?.email) {
    redirect("/");
  }

  await dbConnect();
  const userData = await User.findOne({ email: session.user.email });

  if (!userData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-3xl font-bold mb-4">No Data Found</h2>
        <p className="text-slate-400">Take a quiz to start building your profile!</p>
        <Link href="/" className="mt-8 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium">
          Explore Quizzes
        </Link>
      </div>
    );
  }

  // Format subjects neatly
  const progressList = userData.progress || [];

  return (
    <div className="max-w-5xl mx-auto py-12">
      <div className="flex items-center gap-4 mb-10">
        <Link href="/" className="p-3 neo-btn rounded-xl transition-all">
          <ArrowLeft className="w-5 h-5 text-neo-secondary" />
        </Link>
        <h1 className="text-4xl font-extrabold tracking-tight text-neo-primary">Your Dashboard</h1>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="neo-flat p-6 rounded-3xl flex items-center gap-4">
          <div className="p-4 neo-pressed rounded-2xl text-indigo-400">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <p className="text-neo-secondary text-sm">Subjects Attempted</p>
            <h3 className="text-3xl font-bold text-neo-primary">{progressList.length}</h3>
          </div>
        </div>
        <div className="neo-flat p-6 rounded-3xl flex items-center gap-4">
          <div className="p-4 neo-pressed rounded-2xl text-emerald-400">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <p className="text-neo-secondary text-sm">Certificates Earned</p>
            <h3 className="text-3xl font-bold text-neo-primary">{progressList.filter((p: any) => p.completed).length}</h3>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-neo-primary">Quiz History & Scores</h2>
      
      {progressList.length === 0 ? (
        <div className="neo-pressed rounded-3xl p-12 text-center">
          <p className="text-slate-400 text-lg">You haven't attempted any quizzes yet.</p>
          <Link href="/" className="inline-block mt-6 px-8 py-4 neo-btn rounded-xl text-indigo-300 font-bold tracking-wide">
            Start Your First Quiz
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {progressList.map((item: any, i: number) => {
            const totalScore = (item.scoreRound1 || 0) + (item.scoreRound2 || 0);

            return (
              <div key={i} className="neo-flat rounded-3xl p-6 relative overflow-hidden flex flex-col">
                {item.completed && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 flex items-center justify-center rounded-bl-full">
                    <Trophy className="w-5 h-5 text-emerald-400 mb-2 ml-2" />
                  </div>
                )}
                
                <h3 className="text-xl font-bold capitalize mb-4 text-neo-accent">
                  {item.subject}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center neo-pressed p-4 rounded-2xl">
                    <span className="text-sm text-neo-secondary">Round 1 (Intermediate)</span>
                    <span className="font-bold text-neo-primary">{item.scoreRound1 || 0} / 20</span>
                  </div>
                  <div className="flex justify-between items-center neo-pressed p-4 rounded-2xl">
                    <span className="text-sm text-neo-secondary">Round 2 (Advanced)</span>
                    <span className="font-bold text-neo-primary">{item.scoreRound2 || 0} / 15</span>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-700 flex justify-between items-center">
                  <div className="text-sm text-neo-secondary">Total Correct Answers</div>
                  <div className="text-xl font-black text-neo-accent neo-convex px-4 py-2 rounded-xl">
                    {totalScore}
                  </div>
                </div>
                
                
                {item.completed && (
                  <div className="mt-4">
                    <div className="text-xs font-bold text-center py-3 neo-pressed text-emerald-400 rounded-xl uppercase tracking-widest mb-4">
                      Assessment Passed
                    </div>
                    <DownloadCertButton subject={item.subject} userName={session.user.name as string} />
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-2">
                  {item.historyRound1 && item.historyRound1.length > 0 && (
                    <details className="neo-pressed rounded-2xl group">
                      <summary className="p-4 font-bold cursor-pointer text-sm text-slate-400 hover:text-slate-200 transition-colors">
                        View Round 1 Questions
                      </summary>
                      <div className="p-5 pt-0 space-y-5 max-h-60 overflow-y-auto custom-scrollbar">
                        {item.historyRound1.map((q: any, qIdx: number) => (
                          <div key={qIdx} className="text-sm">
                            <p className="font-semibold text-neo-primary mb-1">Q: {q.question}</p>
                            <div className="flex items-center gap-2">
                              {q.isCorrect ? (
                                <span className="text-emerald-500 font-bold">✅ Correct: {q.correctAnswer}</span>
                              ) : (
                                <span className="text-rose-500 font-bold">❌ Wrong (You: {q.userAnswer} | Answer: {q.correctAnswer})</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}

                  {item.historyRound2 && item.historyRound2.length > 0 && (
                    <details className="neo-pressed rounded-2xl group mt-4">
                      <summary className="p-4 font-bold cursor-pointer text-sm text-slate-400 hover:text-slate-200 transition-colors">
                        View Round 2 Questions
                      </summary>
                      <div className="p-5 pt-0 space-y-5 max-h-60 overflow-y-auto custom-scrollbar">
                        {item.historyRound2.map((q: any, qIdx: number) => (
                          <div key={qIdx} className="text-sm">
                            <p className="font-semibold text-neo-primary mb-1">Q: {q.question}</p>
                            <div className="flex items-center gap-2">
                              {q.isCorrect ? (
                                <span className="text-emerald-500 font-bold">✅ Correct: {q.correctAnswer}</span>
                              ) : (
                                <span className="text-rose-500 font-bold">❌ Wrong (You: {q.userAnswer} | Answer: {q.correctAnswer})</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
