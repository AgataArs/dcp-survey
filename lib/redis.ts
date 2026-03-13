import { Redis } from "@upstash/redis";

let redis: Redis | null = null;

export function getRedis(): Redis {
  if (!redis) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
  }
  return redis;
}

export type SurveyResponse = {
  id: string;
  timestamp: number;
  answers: Record<string, string | string[]>;
};

export async function saveResponse(answers: Record<string, string | string[]>) {
  const r = getRedis();
  const id = `resp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const response: SurveyResponse = { id, timestamp: Date.now(), answers };
  await r.lpush("survey:responses", JSON.stringify(response));
  return id;
}

export async function getAllResponses(): Promise<SurveyResponse[]> {
  const r = getRedis();
  const raw = await r.lrange("survey:responses", 0, -1);
  return raw.map((item) => {
    if (typeof item === "string") return JSON.parse(item);
    return item as SurveyResponse;
  });
}
