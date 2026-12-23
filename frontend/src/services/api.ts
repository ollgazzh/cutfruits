const API_URL = 'http://localhost:8000/api'

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
  token?: string,
) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.detail ||
      data?.username?.[0] ||
      data?.password?.[0] ||
      'Произошла ошибка запроса',
    )
  }

  return data
}
