import type { ApiSuccess, HealthData } from "@threadaxe/shared";
export function GET() {
  const response: ApiSuccess<HealthData> = {
    data: { service: "threadaxe-api", status: "ok", apiVersion: "v1" }
  };
  return Response.json(response, { headers: { "Cache-Control": "no-store" } });
}
