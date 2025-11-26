export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export interface ApiFetchOptions extends RequestInit {
  body?: BodyInit | null;
  json?: unknown;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

export async function apiFetch<T>(path: string, { headers, json, body, ...rest }: ApiFetchOptions = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: json ? JSON.stringify(json) : body,
    ...rest,
  });

  const contentType = response.headers.get("content-type");
  const payload = contentType && contentType.includes("application/json") ? await response.json() : await response.text();

  if (!response.ok) {
    throw new ApiError(response.status, (payload as { message?: string })?.message ?? "요청을 처리하지 못했습니다.", payload);
  }

  return payload as T;
}
