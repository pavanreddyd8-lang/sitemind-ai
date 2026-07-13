import axiosClient from "./axiosClient";

export async function getMySites() {
    const response = await axiosClient.get("/sites");
    return response.data;
}

export async function createSite(site) {
    const response = await axiosClient.post("/sites", site);
    return response.data;
}