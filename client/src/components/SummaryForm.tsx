import { useState } from "react";
import axios from "axios";

interface SummaryResponse {
  _id: string;
  summary: string;
}

export default function SummaryForm() {
  const [transcript, setTranscript] = useState("");
  const [prompt, setPrompt] = useState("");
  const [summary, setSummary] = useState("");
  const [recipients, setRecipients] = useState("");
  const [summaryId, setSummaryId] = useState("");

  const handleGenerate = async () => {
    try {
      const res = await axios.post<SummaryResponse>(
        "http://localhost:5000/api/summaries",
        { transcript, prompt }
      );
      setSummary(res.data.summary);
      setSummaryId(res.data._id);
    } catch (err) {
      console.error(err);
      alert("Failed to generate summary");
    }
  };

  const handleShare = async () => {
    if (!summaryId) return alert("Generate summary first");
    try {
      await axios.post(
        `http://localhost:5000/api/summaries/${summaryId}/share`,
        { recipients: recipients.split(",").map((e) => e.trim()) }
      );
      alert("Email sent!");
    } catch (err) {
      console.error(err);
      alert("Failed to send email");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        backgroundColor: "#f9f9f9",
        padding: 20,
        borderRadius: 8,
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <label>
        Transcript:
        <textarea
          placeholder="Paste transcript here"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          rows={6}
          style={{ width: "100%", marginTop: 4 }}
        />
      </label>

      <label>
        Custom Prompt:
        <input
          placeholder="Summarize in bullet points, highlight action items, etc."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ width: "100%", marginTop: 4, padding: 6 }}
        />
      </label>

      <button
        onClick={handleGenerate}
        style={{
          padding: 8,
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Generate Summary
      </button>

      <label>
        Summary:
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={6}
          style={{ width: "100%", marginTop: 4 }}
        />
      </label>

      <label>
        Recipients (comma separated):
        <input
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
          style={{ width: "100%", marginTop: 4, padding: 6 }}
        />
      </label>

      <button
        onClick={handleShare}
        disabled={!summaryId}
        style={{
          padding: 8,
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Share via Email
      </button>
    </div>
  );
}

export {};
