const baseUrl = "http://127.0.0.1:8000";

type ContentType = "application/json" | "application/x-www-form-urlencoded";

type Headers = {
  Authorization?: `Bearer ${string}`;
  "Content-Type"?: ContentType;
};

type SearchParams = Record<string, string | number>;

type FetcherOptions = {
  path: `/${string}`;
  headers?: Headers;
  method: "get" | "post" | "delete";
  body?: string | URLSearchParams;
  searchParams?: SearchParams;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export default async <ResultType = void>({
  path,
  headers = {},
  method,
  body,
  searchParams = {},
}: FetcherOptions): Promise<ResultType> => {
  const url = new URL(path, baseUrl);

  for (const [param, value] of Object.entries(searchParams)) {
    url.searchParams.append(param, String(value));
  }

  const response = await fetch(url.toString(), {
    method: method.toUpperCase(),
    headers,
    body,
  });

  if (!response.ok) {
    let message = "Произошла ошибка при выполнении запроса";

    try {
      const errorData: { detail?: string } = await response.json();
      message = errorData.detail ?? message;
    } catch {}

    throw new ApiError(message, response.status);
  }

  if (
    response.status === 204 ||
    response.headers.get("content-length") === "0"
  ) {
    return undefined as ResultType;
  }
  const responseText = await response.text();

  if (!responseText) {
    return undefined as ResultType;
  }

  return JSON.parse(responseText) as ResultType;
};
