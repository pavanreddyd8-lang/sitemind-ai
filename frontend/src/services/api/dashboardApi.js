import axiosClient from "./axiosClient";

export async function getDashboard(siteId) {

    const response = await axiosClient.get(

        `/sites/${siteId}/dashboard`

    );

    return response.data;

}