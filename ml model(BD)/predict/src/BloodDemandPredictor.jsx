import axios from "axios";
import React, { useState } from "react";

function BloodDemandPredictor() {
  const [formData, setFormData] = useState({
    district: "",
    bloodGroup: "",
    total_donations: "",
    available_units: "",
    is_festival_week: "",
    is_holiday: "",
    is_exam: "",
    is_monsoon: "",
    population_density: "",
    hospital_count: "",
    accident_rate: "",
    rainfall_mm: "",
    avg_temperature: "",
    donor_registration_trend: ""
  });

  const [prediction, setPrediction] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", formData);
      setPrediction(res.data.predicted_demand);
    } catch (error) {
      console.error("Prediction error:", error);
      alert("Error fetching prediction");
    }
  };

  return (
    <div className="container">
      <h2>🩸 Blood Demand Predictor</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <div key={key}>
            <label>{key}: </label>
            <input
              name={key}
              value={formData[key]}
              onChange={handleChange}
              type="text"
              required
            />
          </div>
        ))}
        <button type="submit">Predict</button>
      </form>
      {prediction && (
        <h3>Predicted Demand: {prediction.toFixed(2)} units</h3>
      )}
    </div>
  );
}

export default BloodDemandPredictor;
