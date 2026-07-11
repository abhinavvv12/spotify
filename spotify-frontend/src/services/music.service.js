import api from "./api";

export const getAllMusics = () => api.get("/music/");
export const getAllAlbums = () => api.get("/music/albums");
export const getAlbumById = (albumId) => api.get(`/music/albums/${albumId}`);

export const uploadMusic = (formData) =>
  api.post("/music/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const createAlbum = (data) => api.post("/music/album", data);