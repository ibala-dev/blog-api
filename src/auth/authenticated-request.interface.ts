export interface AuthenticatedRequest {
  user: {
    id: number;
    name: string;
    email: string;
  };
}