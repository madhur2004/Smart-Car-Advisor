import { useNavigate } from "react-router-dom";
import { useRecommendations } from "../hooks/useRecommendations";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import RecommendationPanel from "../components/RecommendationPanel";
import ComparisonTable from "../components/ComparisonTable";

export default function Results() {
  const { loading, error, recommendations, clearResults } =
    useRecommendations();
  const navigate = useNavigate();

  const handleBack = () => {
    clearResults();
    navigate("/");
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="results-page">
        <button className="btn-back" onClick={handleBack}>
          ← Back
        </button>
        <ErrorState message={error} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  const cars = recommendations?.data;

  return (
    <div className="results-page">
      <button className="btn-back" onClick={handleBack}>
        ← Back to Filters
      </button>

      {cars && cars.length > 0 ? (
        <>
          <RecommendationPanel cars={cars} />
          <ComparisonTable cars={cars} />
        </>
      ) : (
        <p className="no-results">
          No recommendations found. Try adjusting your filters.
        </p>
      )}
    </div>
  );
}
