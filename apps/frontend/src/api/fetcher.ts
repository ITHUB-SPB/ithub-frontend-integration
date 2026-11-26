const baseUrl = 'http://127.0.0.1:8000'

type Headers = Record<string, string>
type SearchParams = Record<string, string | number>
type SearchParams = Record<string, string | number>
type GetOrDeleteOptions = { path: `/${string}`; headers?: Headers; method?: 'get' | 'delete'; searchParams?: SearchParams }
type FormPostOptions = { path: `/${string}`; method: 'post'; headers: Headers & { 'Content-Type': 'application/x-www-form-urlencoded' }; body: URLSearchParams; searchParams?: SearchParams }
type JsonPostOptions = { path: `/${string}`; method: 'post'; headers: Headers & { 'Content-Type': 'application/json' }; body: string; searchParams?: SearchParams }
type FetcherOptions = GetOrDeleteOptions | FormPostOptions | JsonPostOptions

export default async function fetcher<T>({ path, headers = {}, method = 'get', body, searchParams = {} }: FetcherOptions): Promise<T> {
    const url = new URL(path, baseUrl)
    Object.entries(searchParams).forEach(([param, value]) => url.searchParams.set(param, String(value)))
    const response = await fetch(url, { credentials: 'include', method, headers, body })
    if (!response.ok) throw new Error((await response.text()) || `Ошибка сервера (${response.status})`)
    if (response.status === 204) return undefined as T
    return response.json() as Promise<T>
}
