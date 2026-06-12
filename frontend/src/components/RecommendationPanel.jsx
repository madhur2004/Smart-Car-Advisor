import CarCard from "./CarCard";

export default function RecommendationPanel({ cars }) {
  if (!cars || cars.length === 0) {
    return <p className="no-results">No cars match your preferences.</p>;
  }

  return (
    <section className="recommendation-panel">
      <h2>Top 3 Picks for You</h2>
      <div className="car-grid">
        {cars.map((car, index) => (
          <CarCard key={car._id || index} car={car} />
        ))}
      </div>
    </section>
  );
}
