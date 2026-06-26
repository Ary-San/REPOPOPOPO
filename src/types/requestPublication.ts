export type RequestStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "CANCELLED";

export type RequestPublication = {
  id: number;
  publicationId: number;
  requesterId: number;
  requesterIsDriver: boolean;
  seats: number;
  message?: string | null;
  pickupPointOrDestine: string;
  externalLatitude?: number | null;
  externalLongitude?: number | null;
  distanceToUtecKm?: number | null;
  status: RequestStatus;
  createdAt: string;
};

export type RequestPublicationPayload = {
  requesterIsDriver: boolean;
  seats: number;
  message?: string;
  pickupPointOrDestine: string;
  externalLatitude?: number | null;
  externalLongitude?: number | null;
};
