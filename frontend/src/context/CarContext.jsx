import { createContext, useState } from "react";
import { fetchRecommendations } from "../api/carApi";

export const CarContext = createContext();

export function CarProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recommendations, setRecommendations] = useState(null);

  const getRecommendations = async (filters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecommendations(filters);
      setRecommendations(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
      setRecommendations(null);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setRecommendations(null);
    setError(null);
  };

  return (
    <CarContext.Provider
      value={{
        loading,
        error,
        recommendations,
        getRecommendations,
        clearResults,
      }}
    >
      {children}
    </CarContext.Provider>
  );
}
