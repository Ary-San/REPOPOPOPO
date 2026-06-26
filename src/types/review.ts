export type Review = {
  id: number;
  rideId: number;
  reviewerId: number;
  reviewedId: number;
  rating: number;
  comment?: string | null;
  createdAt: string;
};

export type ReviewPayload = {
  rideId: number;
  reviewedId: number;
  rating: number;
  comment?: string;
};
