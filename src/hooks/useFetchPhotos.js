import { useState, useEffect } from "react";

export const useFetchPhotos = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        // API se 30 photos mangwa rahe hain
        const response = await fetch("https://picsum.photos/v2/list?limit=30");

        if (!response.ok) {
          throw new Error("Photos load nahi ho payi, check your internet!");
        }

        const data = await response.json();
        setPhotos(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  // Ye return karna mandatory hai: photos, loading, aur error
  return { photos, loading, error };
};
