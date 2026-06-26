import { api } from "./api";
import { Vehicle, VehiclePayload } from "../types/vehicle";
import { getErrorMessage } from "../utils/errorMessages";

export const vehicleService = {
  async list(): Promise<Vehicle[]> {
    try {
      const { data } = await api.get<Vehicle[]>("/vehicles");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async get(id: number): Promise<Vehicle> {
    try {
      const { data } = await api.get<Vehicle>(`/vehicles/${id}`);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async create(payload: VehiclePayload): Promise<Vehicle> {
    try {
      const { data } = await api.post<Vehicle>("/vehicles", payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async update(id: number, payload: VehiclePayload): Promise<Vehicle> {
    try {
      const { data } = await api.put<Vehicle>(`/vehicles/${id}`, payload);
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
  async remove(id: number): Promise<void> {
    try {
      await api.delete(`/vehicles/${id}`);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
