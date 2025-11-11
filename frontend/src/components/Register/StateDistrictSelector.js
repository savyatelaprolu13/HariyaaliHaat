import React, { useState } from "react";
import "./RegisterPage.css";

const StateDistrictSelector = ({ register, errors }) => {
  const [selectedState, setSelectedState] = useState("");
  const [districts, setDistricts] = useState([]);

  // Data for states and their districts
  const stateDistrictData = {
    "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Hanumakonda"],
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Chittoor"],
    // Add more states and districts as needed
  };

  // Handle state change
  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setDistricts(stateDistrictData[state] || []); // Update districts based on selected state
  };

  return (
    <div className="form-group">
      <label htmlFor="state">State</label>
      <select
        id="state"
        {...register("state", { required: "State is required" })}
        value={selectedState}
        onChange={handleStateChange}
        aria-label="Select your state"
      >
        <option value="">Select State</option>
        <option value="Telangana">Telangana</option>
        <option value="Andhra Pradesh">Andhra Pradesh</option>
        {/* Add more state options */}
      </select>
      {errors.state && <span className="error">{errors.state.message}</span>}

      {/* Districts dropdown */}
      {selectedState && (
        <>
          <label htmlFor="district">District</label>
          <select
            id="district"
            {...register("district", { required: "District is required" })}
            aria-label="Select your district"
          >
            <option value="">Select District</option>
            {districts.map((district, index) => (
              <option key={index} value={district}>
                {district}
              </option>
            ))}
          </select>
          {errors.district && <span className="error">{errors.district.message}</span>}
        </>
      )}
    </div>
  );
};

export default StateDistrictSelector;