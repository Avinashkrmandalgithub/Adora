import api from "./api";

export const createReport = ({ adId, reason, description = "" }) => {
  return api.post("/reports", {
    adId,
    reason,
    description,
  });
};
