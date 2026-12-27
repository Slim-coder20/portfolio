import type { IncomingMessage, ServerResponse } from "node:http";

// Forme des objets fournis par les fonctions Node de Vercel.
export type ApiRequest = IncomingMessage & {
  body?: Record<string, unknown>;
  query: Record<string, string | undefined>;
};

export type ApiResponse = ServerResponse & {
  status(code: number): ApiResponse;
  json(body: unknown): void;
};
