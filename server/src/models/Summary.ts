import { Schema, model, Document } from "mongoose";

export interface ISummary extends Document {
  transcript: string;
  prompt: string;
  summary: string;
  recipients: string[];
  createdAt: Date;
}

const summarySchema = new Schema<ISummary>({
  transcript: { type: String, required: true },
  prompt: { type: String, required: true },
  summary: { type: String, required: true },
  recipients: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

export const Summary = model<ISummary>("Summary", summarySchema);
