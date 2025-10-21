const MET_API_ROOT = import.meta.env.VITE_MET_API_ROOT;

export const fetchRandomPaintingId = async () => {
  const searchUrl = `${MET_API_ROOT}/search?medium=Paintings&hasImages=true&isPublicDomain=true&q=*`;

  const res = await fetch(searchUrl);
  const data = await res.json();

  if (!data.objectIDs || data.objectIDs.length === 0) {
    throw new Error("No available paintings");
  }

  const randomIndex = Math.floor(Math.random() * data.objectIDs.length);

  return data.objectIDs[randomIndex];
};
