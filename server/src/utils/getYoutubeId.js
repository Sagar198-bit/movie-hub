export const getYoutubeId = (url) => {
  const regex =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;
  const match = url?.match(regex);
  return match ? match[1] : null;
};