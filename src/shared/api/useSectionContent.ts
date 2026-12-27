import { useEffect, useState } from "react";
import type { SectionContents, SectionKey } from "../../../shared/types";
import { requestJson } from "./client";

// Contenu éditable d'une section. `defaults` s'affiche tout de suite et sert
// de repli si l'appel échoue ou si rien n'est en base.
export function useSectionContent<K extends SectionKey>(
  section: K,
  defaults: SectionContents[K],
): SectionContents[K] {
  const [content, setContent] = useState(defaults);

  useEffect(() => {
    requestJson<Partial<SectionContents[K]> | null>(`/api/content/${section}`)
      .then((data) => {
        if (data) setContent((current) => ({ ...current, ...data }));
      })
      .catch(() => {});
  }, [section]);

  return content;
}
