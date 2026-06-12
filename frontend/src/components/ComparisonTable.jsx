import { formatPrice } from "../utils/formatPrice";

export default function ComparisonTable({ cars }) {
  if (!cars || cars.length === 0) return null;

  return (
    <section className="comparison-table-section">
      <h2>Side‑by‑Side Comparison</h2>
      <div className="table-container">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Attribute</th>
              {cars.map((car) => (
                <th key={car._id || car.name}>{car.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Brand</td>
              {cars.map((car) => (
                <td key={car._id}>{car.brand}</td>
              ))}
            </tr>
            <tr>
              <td>Price</td>
              {cars.map((car) => (
                <td key={car._id}>{formatPrice(car.price)}</td>
              ))}
            </tr>
            <tr>
              <td>Mileage (km/l)</td>
              {cars.map((car) => (
                <td key={car._id}>{car.mileage}</td>
              ))}
            </tr>
            <tr>
              <td>Safety Rating</td>
              {cars.map((car) => (
                <td key={car._id}>{car.safetyRating}/5</td>
              ))}
            </tr>
            <tr>
              <td>Fuel Type</td>
              {cars.map((car) => (
                <td key={car._id} className="capitalize">
                  {car.fuelType}
                </td>
              ))}
            </tr>
            <tr>
              <td>Type</td>
              {cars.map((car) => (
                <td key={car._id}>{car.type}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
