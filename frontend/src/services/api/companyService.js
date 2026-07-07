import apiClient from "./apiClient";

export const registerCompany = async (request) => {
    const response = await apiClient.post("/companies", request);
    return response.data;
};