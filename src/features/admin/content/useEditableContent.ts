import { useEffect, useState } from "react";
import type { SectionContents, SectionKey } from "../../../../shared/types";
import { errorMessage, jsonBody, requestJson } from "../../../shared/api/client";

// `empty` complète un document absent ou incomplet, pour que les formulaires
// ne plantent pas sur une base vide.
export function useEditableContent<K extends SectionKey>(
  section: K,
  empty: SectionContents[K],
) {
  const [data, setData] = useState<SectionContents[K] | null>(null);
  const [status, setStatus] = useState<"loading" | "error" | "done">("loading");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    requestJson<Partial<SectionContents[K]> | null>(`/api/content/${section}?t=${Date.now()}`)
      .then((doc) => {
        setData({ ...empty, ...doc });
        setStatus("done");
      })
      .catch(() => setStatus("error"));
  }, [section, empty]);

  const save = async () => {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await requestJson(`/api/content/${section}`, jsonBody("PUT", data));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return { data, setData, status, save, saving, error, saved };
}
