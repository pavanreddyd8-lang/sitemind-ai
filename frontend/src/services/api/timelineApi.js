import axiosClient from "./axiosClient";

export const getTimeline = async (siteId) => {

    const response = await axiosClient.get(
        `/sites/${siteId}/timeline`
    );

    return response.data;
};