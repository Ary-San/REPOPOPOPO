import { useCallback, useEffect, useState } from "react";
import { requestPublicationService } from "../services/requestPublicationService";
import { RequestPublication } from "../types/requestPublication";

export const useRequests = () => {
  const [requests, setRequests] = useState<RequestPublication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRequests(await requestPublicationService.list());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudieron cargar las solicitudes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { requests, setRequests, loading, error, refetch };
};
