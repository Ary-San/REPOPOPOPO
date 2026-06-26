import { api } from "./api";
import { RequestPublication, RequestPublicationPayload } from "../types/requestPublication";
import { getErrorMessage } from "../utils/errorMessages";

export const requestPublicationService = {
  async list(): Promise<RequestPublication[]> {
    try {
      const { data } = await api.get<RequestPublication[]>("/request-publications");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async get(id: number): Promise<RequestPublication> {
    try {
      const { data } = await api.get<RequestPublication>(`/request-publications/${id}`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async create(payload: RequestPublicationPayload & { publicationId?: number }): Promise<RequestPublication> {
    try {
      const { data } = await api.post<RequestPublication>("/request-publications", payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async update(id: number, payload: RequestPublicationPayload): Promise<RequestPublication> {
    try {
      const { data } = await api.put<RequestPublication>(`/request-publications/${id}`, payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async remove(id: number): Promise<void> {
    try {
      await api.delete(`/request-publications/${id}`);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async cancel(id: number): Promise<RequestPublication> {
    try {
      const { data } = await api.patch<RequestPublication>(`/request-publications/${id}/cancel`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async reject(id: number): Promise<RequestPublication> {
    try {
      const { data } = await api.patch<RequestPublication>(`/request-publications/${id}/reject`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async accept(id: number, vehicleId: number): Promise<RequestPublication> {
    try {
      const { data } = await api.patch<RequestPublication>(`/request-publications/${id}/accept`, { vehicleId });
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
