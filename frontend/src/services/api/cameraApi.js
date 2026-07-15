import axiosClient from "./axiosClient";

export async function getSiteCameras(siteId) {

    const response = await axiosClient.get(`/sites/${siteId}/cameras`);

    return response.data;

}

export async function createCamera({ siteId, camera }) {

    const response = await axiosClient.post(
        `/sites/${siteId}/cameras`,
        camera
    );

    return response.data;

}
export async function getCamera(cameraId) {

    const response = await axiosClient.get(`/cameras/${cameraId}`);

    return response.data;

}

export async function updateCamera(cameraId, request) {

    const response = await axiosClient.put(
        `/cameras/${cameraId}`,
        request
    );

    return response.data;

}