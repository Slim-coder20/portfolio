import type { ApiRequest, ApiResponse } from "../_lib/http.js";
import { isAuthenticated } from "../_lib/auth.js";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Méthode non autorisée" });
    return;
  }

  res.status(200).json({ authenticated: isAuthenticated(req) });
}
