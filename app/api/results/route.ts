import { NextResponse } from "next/server";
import { getAllResponses } from "@/lib/redis";
import { QUESTIONS } from "@/lib/questions";

export const revalidate = 0;

export async function GET() {
  try {
    const responses = await getAllResponses();
    const total = responses.length;

    // Aggregate per question
    const aggregated: Record<string, Record<string, number>> = {};
    const textAnswers: Record<string, string[]> = {};

    for (const q of QUESTIONS) {
      if (q.type === "text") {
        textAnswers[q.id] = [];
      } else {
        aggregated[q.id] = {};
      }
    }

    for (const resp of responses) {
      for (const q of QUESTIONS) {
        const answer = resp.answers[q.id];
        if (!answer) continue;

        if (q.type === "text") {
          if (typeof answer === "string" && answer.trim()) {
            textAnswers[q.id].push(answer.trim());
          }
        } else {
          const vals = Array.isArray(answer) ? answer : [answer];
          for (const val of vals) {
            aggregated[q.id][val] = (aggregated[q.id][val] || 0) + 1;
          }
        }
      }
    }

    return NextResponse.json({ total, aggregated, textAnswers });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
