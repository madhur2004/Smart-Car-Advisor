import { useState } from "react";

export default function FilterForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    budget: 1000000,
    fuelType: "petrol",
    usage: "city",
    priority: "balanced",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "budget" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Format budget as Indian currency for display
  const formatBudget = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <form className="filter-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="budget">
          Budget: <strong>{formatBudget(formData.budget)}</strong>
        </label>
        <input
          type="range"
          id="budget"
          name="budget"
          min={50000}
          max={5000000}
          step={50000}
          value={formData.budget}
          onChange={handleChange}
          className="budget-slider"
        />
        <div className="slider-labels">
          <span>₹50k</span>
          <span>₹50L</span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="fuelType">Fuel Type</label>
        <select
          id="fuelType"
          name="fuelType"
          value={formData.fuelType}
          onChange={handleChange}
        >
          <option value="petrol">Petrol</option>
          <option value="diesel">Diesel</option>
          <option value="ev">EV</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="usage">Usage</label>
        <select
          id="usage"
          name="usage"
          value={formData.usage}
          onChange={handleChange}
        >
          <option value="city">City</option>
          <option value="highway">Highway</option>
          <option value="family">Family</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="mileage">Mileage</option>
          <option value="safety">Safety</option>
          <option value="price">Price</option>
          <option value="balanced">Balanced</option>
        </select>
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? "Searching..." : " Find Best Cars"}
      </button>
    </form>
  );
}
