import axios from "axios";

export const httpMessageByStatus: Record<number, string> = {
  400: "Revisa los datos enviados. Hay un campo incompleto o con formato invalido.",
  401: "Tu sesion expiro. Inicia sesion nuevamente.",
  403: "No tienes permiso para realizar esta accion.",
  404: "No encontramos el recurso solicitado.",
  409: "Ya existe un registro con esos datos o hay un conflicto con la solicitud.",
  500: "El servidor tuvo un problema. Intenta de nuevo en unos minutos."
};

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const backendMessage = error.response?.data?.message || error.response?.data?.error;
    if (typeof backendMessage === "string" && backendMessage.trim()) return backendMessage;
    if (status && httpMessageByStatus[status]) return httpMessageByStatus[status];
    if (error.code === "ECONNABORTED") return "La API demoro demasiado en responder.";
    if (error.message === "Network Error") return "No se pudo conectar con la API. Verifica EXPO_PUBLIC_API_URL y que Spring Boot este activo.";
  }
  return "Ocurrio un error inesperado. Intenta nuevamente.";
};
