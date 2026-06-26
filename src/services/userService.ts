import { api } from "./api";
import { User } from "../types/user";
import { getErrorMessage } from "../utils/errorMessages";

export const userService = {
  async me(): Promise<User> {
    try {
      const { data } = await api.get<User>("/users/me");
      return data;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }
};
