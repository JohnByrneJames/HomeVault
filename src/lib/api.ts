const API_BASE_URL = 'http://localhost:3000'

interface FetchOptions extends RequestInit {
    data?: Record<string, unknown> | FormData | any[];
}

export const api = {
    get: (endpoint: string, options: FetchOptions = {}) => request(endpoint, { ...options, method: 'GET' }),
    post: (endpoint: string, options: FetchOptions = {}) => request(endpoint, { ...options, method: 'POST' }),
    put: (endpoint: string, options: FetchOptions = {}) => request(endpoint, { ...options, method: 'PUT' }),
    delete: (endpoint: string, options: FetchOptions = {}) => request(endpoint, { ...options, method: 'DELETE' }),
}

async function request(endpoint: string, options: FetchOptions = {}) {
    const { data, headers: customHeaders, ...customOptions } = options

    const token = localStorage.getItem('homevault_token')

    const headers = new Headers({
        'Content-Type': 'application/json',
        ...customHeaders,
    })

    if (token) {
        headers.set('Authorization', `Bearer ${token}`)
    }

    const config: RequestInit = {
        ...customOptions,
        headers,
    }

    if (data instanceof FormData) {
        headers.delete('Content-Type')
        config.body = data
    } else if (data) {
        config.body = JSON.stringify(data)
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

    // Handle empty responses (like 204 No Content for DELETE)
    const text = await response.text()
    const result = text ? JSON.parse(text) : {}

    if (!response.ok) {
        throw new Error(result.error || 'API Request failed')
    }

    return result
}
