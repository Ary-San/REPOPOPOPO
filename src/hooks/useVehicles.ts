import { useCallback, useEffect, useState } from "react";
import { vehicleService } from "../services/vehicleService";
import { Vehicle } from "../types/vehicle";

export const useVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setVehicles(await vehicleService.list());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudieron cargar los vehiculos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { vehicles, setVehicles, loading, error, refetch };
};
