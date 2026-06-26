import { api } from "./api";
import { Ride } from "../types/ride";
import { getErrorMessage } from "../utils/errorMessages";

export const rideService = {
  async list(): Promise<Ride[]> {
    try {
      const { data } = await api.get<Ride[]>("/rides");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async get(id: number): Promise<Ride> {
    try {
      const { data } = await api.get<Ride>(`/rides/${id}`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
