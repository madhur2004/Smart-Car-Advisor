import { useNavigate } from "react-router-dom";
import FilterForm from "../components/FilterForm";
import { useRecommendations } from "../hooks/useRecommendations";

export default function Home() {
  const navigate = useNavigate();
  const { getRecommendations, loading } = useRecommendations();

  const handleSubmit = async (filters) => {
    await getRecommendations(filters);
    navigate("/results");
  };

  return (
    <div className="home-page">
      <div className="form-wrapper">
        <h2>Find Your Ideal Car</h2>
        <FilterForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
