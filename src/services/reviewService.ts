import { api } from "./api";
import { Review, ReviewPayload } from "../types/review";
import { getErrorMessage } from "../utils/errorMessages";

export const reviewService = {
  async list(): Promise<Review[]> {
    try {
      const { data } = await api.get<Review[]>("/reviews");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async get(id: number): Promise<Review> {
    try {
      const { data } = await api.get<Review>(`/reviews/${id}`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async create(payload: ReviewPayload): Promise<Review> {
    try {
      const { data } = await api.post<Review>("/reviews", payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async update(id: number, payload: ReviewPayload): Promise<Review> {
    try {
      const { data } = await api.put<Review>(`/reviews/${id}`, payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async remove(id: number): Promise<void> {
    try {
      await api.delete(`/reviews/${id}`);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
