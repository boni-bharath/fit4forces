export interface User {
  id: number;
  name: string;
  age: number;
  weight: number;
  height?: number;
  goals: string[];
}

type SignupPayload = {
  name: string;
  password: string;
  age: number;
  weight: number;
  height?: number;
  goals: string[];
};

function getErrorMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  if (!("error" in data)) return null;
  const error = (data as { error?: unknown }).error;
  return typeof error === "string" ? error : null;
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    credentials: "include",
  });

  const data: unknown = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(getErrorMessage(data) || "Request failed");
  }
  return data as T;
}

export async function signup(payload: SignupPayload): Promise<User> {
  const result = await api<{ user: User }>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return result.user;
}

export async function login(name: string, password: string): Promise<User> {
  const result = await api<{ user: User }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ name, password }),
  });
  return result.user;
}

export async function getCurrentUser(): Promise<User | null> {
  const result = await api<{ user: User | null }>("/api/auth/me");
  return result.user;
}

export async function logout(): Promise<void> {
  await api("/api/auth/logout", { method: "POST" });
}
