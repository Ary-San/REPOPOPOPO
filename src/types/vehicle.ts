export type Vehicle = {
  id: number;
  ownerId: number;
  plate: string;
  brand: string;
  model: string;
  color: string;
  seats: number;
};

export type VehiclePayload = {
  plate: string;
  brand: string;
  model: string;
  color: string;
  seats: number;
};
