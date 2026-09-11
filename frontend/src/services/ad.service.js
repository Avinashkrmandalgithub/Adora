import api from "./api";

export const createAd = (formData) => {
  return api.post("/ads", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getAds = (params) => {
  return api.get("/ads", {
    params,
  });
};

export const getAdById = (id) => {
  return api.get(`/ads/${id}`);
};

export const getMyAds = () => {
  return api.get("/ads/my-ads");
};

export const updateAd = (id, formData) => {
  return api.put(`/ads/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteAd = (id) => {
  return api.delete(`/ads/${id}`);
};

export const promoteAd = (id, data) => {
  return api.post(`/ads/${id}/promote`, data);
};
