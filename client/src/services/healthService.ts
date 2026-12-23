import { apiRequest } from "./api";

export interface HealthResponse {
  success: boolean;
  status: "healthy" | "degraded";
  services: {
    api: string;
    database: string;
  };
  timestamp: string;
}

export function getHealthStatus(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>("/health");
}
