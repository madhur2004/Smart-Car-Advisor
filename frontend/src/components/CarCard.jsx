import { formatPrice } from "../utils/formatPrice";

export default function CarCard({ car }) {
  const safetyStars = "⭐".repeat(car.safetyRating);

  return (
    <div className="car-card">
      <h3 className="car-name">{car.name}</h3>
      <p className="car-brand">{car.brand}</p>
      <ul className="car-details">
        <li>
          <span className="label">Price:</span>
          <strong>{formatPrice(car.price)}</strong>
        </li>
        <li>
          <span className="label">Mileage:</span>
          <strong>{car.mileage} km/l</strong>
        </li>
        <li>
          <span className="label">Safety:</span>
          <strong>
            {safetyStars} ({car.safetyRating}/5)
          </strong>
        </li>
        <li>
          <span className="label">Fuel:</span>
          <strong className="capitalize">{car.fuelType}</strong>
        </li>
        <li>
          <span className="label">Type:</span>
          <strong>{car.type}</strong>
        </li>
      </ul>
      <div className="car-explanation">
        <p> {car.explanation}</p>
      </div>
    </div>
  );
}
