import { api } from "./api";
import { Publication, PublicationPayload } from "../types/publication";
import { RequestPublication, RequestPublicationPayload } from "../types/requestPublication";
import { getErrorMessage } from "../utils/errorMessages";

export const publicationService = {
  async list(): Promise<Publication[]> {
    try {
      const { data } = await api.get<Publication[]>("/publications");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async get(id: number): Promise<Publication> {
    try {
      const { data } = await api.get<Publication>(`/publications/${id}`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async create(payload: PublicationPayload): Promise<Publication> {
    try {
      const { data } = await api.post<Publication>("/publications", payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async update(id: number, payload: PublicationPayload): Promise<Publication> {
    try {
      const { data } = await api.put<Publication>(`/publications/${id}`, payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async remove(id: number): Promise<void> {
    try {
      await api.delete(`/publications/${id}`);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async listRequests(publicationId: number): Promise<RequestPublication[]> {
    try {
      const { data } = await api.get<RequestPublication[]>(`/publications/${publicationId}/requests`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async createRequest(publicationId: number, payload: RequestPublicationPayload): Promise<RequestPublication> {
    try {
      const { data } = await api.post<RequestPublication>(`/publications/${publicationId}/requests`, payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
