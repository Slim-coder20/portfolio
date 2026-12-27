// Point d'entrée unique pour les appels à l'API : une réponse en erreur
// devient une exception, au lieu d'être traitée comme une donnée.
export async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  // `undefined` = réponse illisible (le JSON `null` reste une réponse valide).
  const data: unknown = await res.json().catch(() => undefined);
  if (!res.ok) {
    const message = (data as { error?: string } | null)?.error;
    throw new Error(message ?? "La requête a échoué");
  }
  if (data === undefined) {
    throw new Error("L'API n'a pas renvoyé de données JSON");
  }
  return data as T;
}

export function jsonBody(method: "POST" | "PUT", body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Erreur inconnue";
}
