import apiClient from "./apiClient";

export const register = async (request) => {
    const response = await apiClient.post(
        "/auth/register",
        request
    );

    return response.data;
};
export const login = async (request) => {

    const response = await apiClient.post(
        "/auth/login",
        request
    );

    return response.data;

};