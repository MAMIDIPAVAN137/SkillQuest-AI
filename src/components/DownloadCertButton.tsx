"use client";

import { Download } from "lucide-react";
export default function DownloadCertButton({ 
  subject, 
  userName,
  scoreRound1 = 20, 
  scoreRound2 = 15
}: { 
  subject: string, 
  userName: string,
  scoreRound1?: number,
  scoreRound2?: number 
}) {
  const handleDownload = async () => {
    const formattedSubject = subject.charAt(0).toUpperCase() + subject.slice(1);
    
    // Calculate percentages
    const level1Score = Math.round((scoreRound1 / 20) * 100);
    const level2Score = Math.round((scoreRound2 / 15) * 100);

    try {
      const response = await fetch('/api/certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName,
          courseName: formattedSubject,
          level1Score,
          level2Score,
          issueDate: new Date().toISOString()
        })
      });

      if (!response.ok) throw new Error("Failed to generate certificate");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${formattedSubject}-Certificate.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error(err);
      alert("Error generating certificate.");
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="mt-4 w-full flex items-center justify-center gap-2 py-4 neo-btn text-indigo-300 rounded-2xl font-bold transition-all"
    >
      <Download className="w-5 h-5" /> Download Certificate
    </button>
  );
}
