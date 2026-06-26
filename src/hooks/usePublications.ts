import { useCallback, useEffect, useState } from "react";
import { publicationService } from "../services/publicationService";
import { Publication } from "../types/publication";

export const usePublications = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setPublications(await publicationService.list());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudieron cargar las publicaciones.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { publications, setPublications, loading, error, refetch };
};
