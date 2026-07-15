import axiosClient from "./axiosClient";

export async function getMySites() {

    const response = await axiosClient.get("/sites");

    return response.data;

}

export async function createSite(site) {

    const response = await axiosClient.post("/sites", site);

    return response.data;

}

export async function getSite(siteId) {

    const response = await axiosClient.get(`/sites/${siteId}`);

    return response.data;

}

/*
 * AI Analysis
 */

export async function analyzeSiteImage(siteId, file) {

    const formData = new FormData();

    // IMPORTANT:
    // Spring Boot expects @RequestPart("file")
    formData.append("file", file);

    const response = await axiosClient.post(

        `/sites/${siteId}/analyze`,

        formData,

        {

            headers: {

                "Content-Type": "multipart/form-data"

            }

        }

    );

    return response.data;

}