
import api from "./api";


export const getJobs = async () => {
    const response = await api.get("/jobs");
    return response.data;
};


export const createJob = async (jobData) => {
    const response = await api.post("/jobs", jobData);
    return response.data;
};


export const updateJob = async (id, jobData) => {
    const response = await api.put(`/jobs/${id}`, jobData);
    return response.data;
};


export const deleteJob = async (id) => {
    const response = await api.delete(`/jobs/${id}`);
    return response.data;
};



export const uploadJobCV = async (id, file) => {
    const formData = new FormData();
    formData.append("cv", file);

    const response = await api.post(`/jobs/${id}/cv`, formData);
    return response.data;
};

export const downloadJobCV = async (id) => {
    const response = await api.get(`/jobs/${id}/cv`, {
        responseType: "blob"
    });

    return response.data;
};