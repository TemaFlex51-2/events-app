import { apiClient, setAuthToken } from "./axiosSettings";

export interface LoginRequestBody {
    initData: string;
}

export interface LoginResponse {
    token?: string;
    access_token?: string;
}

/**
 * POST /api/login
 * В тело запроса отправляется только поле `initData`.
 */
export async function login(body: LoginRequestBody): Promise<LoginResponse> {
    const { data } = await apiClient.post<LoginResponse>("/api/login", {
        initData: body.initData,
    });

    const token = data.token ?? data.access_token ?? null;
    if (token) {
        setAuthToken(token);
    }

    return data;
}
