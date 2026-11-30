import apiService from "../api/apiService";
import { API_URLS } from "../api/apiUrls";

export const getPropertyById = async (id) => {
  try {
    const res = await apiService.get(`${API_URLS.PROPERTY}/${encodeURIComponent(id)}`);
    return res.data?.data ?? null;
  } catch (error) {
    if (error?.response?.status === 404) {
      return null;
    }
    throw error;
  }
};
