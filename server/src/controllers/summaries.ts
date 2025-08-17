import { Request, Response } from "express";
import { Summary } from "../models/Summary";
import { generateSummary } from "../services/ai";
import { sendEmail } from "../services/email";

export async function createSummary(req: Request, res: Response) {
  try {
    const { transcript, prompt } = req.body;
    if (!transcript || !prompt) {
      return res
        .status(400)
        .json({ error: "Transcript and prompt are required" });
    }

    const summaryText = await generateSummary(transcript, prompt);

    const summary = new Summary({ transcript, prompt, summary: summaryText });
    await summary.save();

    res.json(summary);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateSummary(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { summary } = req.body;

    const updated = await Summary.findByIdAndUpdate(
      id,
      { summary },
      { new: true }
    );

    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function shareSummary(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { recipients } = req.body;

    const summary = await Summary.findById(id);
    if (!summary) return res.status(404).json({ error: "Summary not found" });

    await sendEmail(recipients, "Meeting Summary", summary.summary);

    summary.recipients = recipients;
    await summary.save();

    res.json({ message: "Email sent successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
