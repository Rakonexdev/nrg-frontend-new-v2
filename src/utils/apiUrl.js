export const getApiBaseUrl = () => {
  const rawUrl = (import.meta.env.VITE_API_URL || '/api').trim();
  if (typeof window !== 'undefined' && window.location.protocol === 'https:' && /^http:\/\//i.test(rawUrl)) {
    return rawUrl.replace(/^http:\/\//i, 'https://');
  }
  return rawUrl;
};
