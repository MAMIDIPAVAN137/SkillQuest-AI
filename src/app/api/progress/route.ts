import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import dbConnect from "@/lib/mongodb";
import { User } from "@/models/User";

export async function POST(req: Request) {
  try {
    const session = await getServerSession();
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { subject, round, score, passed, history } = await req.json();
    await dbConnect();

    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Update progress
    const progressIndex = user.progress.findIndex((p: any) => p.subject === subject);
    if (progressIndex > -1) {
      if (round === 1) {
        user.progress[progressIndex].scoreRound1 = Math.max(score, user.progress[progressIndex].scoreRound1 || 0);
        if (history) user.progress[progressIndex].historyRound1 = history;
      } else if (round === 2) {
        user.progress[progressIndex].scoreRound2 = Math.max(score, user.progress[progressIndex].scoreRound2 || 0);
        if (passed) user.progress[progressIndex].completed = true;
        if (history) user.progress[progressIndex].historyRound2 = history;
      }
    } else {
      user.progress.push({
        subject,
        scoreRound1: round === 1 ? score : 0,
        scoreRound2: round === 2 ? score : 0,
        historyRound1: round === 1 && history ? history : [],
        historyRound2: round === 2 && history ? history : [],
        completed: round === 2 && passed,
      });
    }

    await user.save();
    return NextResponse.json({ success: true, progress: user.progress });

  } catch (error) {
    console.error("Progress save error", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
