export const formatDateTime = (iso?: string | null) => {
  if (!iso) return "Fecha por confirmar";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("es-PE", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
};

export const toLocalDateTimeIso = (dateText: string) => {
  const cleaned = dateText.trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(cleaned)) return cleaned;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(cleaned)) return `${cleaned}:00`;
  return cleaned;
};

export const formatKm = (km?: number | null) => (typeof km === "number" ? `${km.toFixed(1)} km` : "Por calcular");
export const studentLabel = (id?: number | null) => (id ? `Estudiante UTEC #${id}` : "Estudiante UTEC");
