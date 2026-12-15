import type {
  ActivityRecord,
  AiScreeningResult,
  DataSource,
  Region,
  TimeMeasurement,
} from "../types";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `TerraGuard API request failed: ${response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}

export const terraGuardApi = {
  getRegions: () => request<Region[]>("/api/regions"),

  getRegion: (id: string) =>
    request<Region>(`/api/regions/${id}`),

  getMeasurements: (id: string, from?: string, to?: string) => {
    const params = new URLSearchParams();

    if (from) params.set("from", from);
    if (to) params.set("to", to);

    return request<TimeMeasurement[]>(
      `/api/regions/${id}/measurements?${params}`
    );
  },

  getActivity: () =>
    request<ActivityRecord[]>("/api/activity"),

  getDataSources: () =>
    request<DataSource[]>("/api/data-sources"),

  // ML anomaly screening for a selected region
  getAiScreening: (regionId: string) =>
    request<AiScreeningResult>(
      `/api/ai/screen/${encodeURIComponent(regionId)}`
    ),

  // ML anomaly screening for all regions
  getAllAiScreenings: () =>
    request<AiScreeningResult[]>("/api/ai/screen"),
};

export { API_BASE_URL };
import type { InSARResponse } from "../types";

export async function getInSARHotspots(): Promise<InSARResponse> {
  const response = await fetch(
    "http://localhost:8000/api/insar/hotspots"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch InSAR hotspots");
  }

  return response.json();
}