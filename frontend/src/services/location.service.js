import api from "./api";

export const searchLocations = (query) => {
  return api.get("/locations/search", {
    params: {
      q: query,
    },
  });
};
