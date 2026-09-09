// apps/web/src/api/client.ts
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

export class ApiError extends Error {
  constructor(public code: string, message: string, public status: number) {
    super(message);
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  const body = await res.json().catch(() => null);
  
  if (!res.ok) {
    // 只在 /admin/me 接口返回 401 时才跳转登录
    
    throw new ApiError(
      body?.error?.code ?? 'UNKNOWN',
      body?.error?.message ?? '请求失败',
      res.status
    );
  }
  return body.data as T;
}