import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AvailableProperties.css";
import SearchBar from "../components/SearchBar";

export default function AvailableProperties() {
  const navigate = useNavigate();

  const [allProperties, setAllProperties] = useState([]);

  // Get all listings from backend when page loads
  useEffect(() => {
    fetch("https://dwellix-portfolio-1.onrender.com/api/listing/get")
      .then(res => res.json())
      .then(data => {
        setAllProperties(data);
      })
      .catch(err => {
        console.error("Fetch error:", err);
      });
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [budgetFilter, setBudgetFilter] = useState("");

  const filteredProperties = allProperties.filter((item) => {
    const matchLoc = !searchTerm || item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = typeFilter === "All" || item.type === typeFilter;
    const matchBudget = !budgetFilter || Number(item.price) <= Number(budgetFilter);
    return matchLoc && matchType && matchBudget;
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = React.useRef();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const types = ["All", "Apartment", "Villa", "Plot"];

  return (
    <div className="properties-container">
      <h1 className="premium-title">Available Properties</h1>
      
      <SearchBar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        budgetFilter={budgetFilter}
        setBudgetFilter={setBudgetFilter}
        dropdownOpen={dropdownOpen}
        setDropdownOpen={setDropdownOpen}
        dropdownRef={dropdownRef}
        types={types}
      />

      {/* PROPERTIES GRID - Uses CSS Grid */}
      <div className="properties-grid">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <div key={property._id || property.id} className="property-card-simple">
              <div className="property-card-image">
                <img src={property.image} alt={property.title} />
              </div>
              
              <div className="property-card-body">
                <span className="property-card-type">{property.type}</span>
                <h3 className="property-card-title">{property.title}</h3>
                <div className="property-card-location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {property.location}
                </div>
                <div className="property-card-price">₹ {property.price} Lakhs</div>
              </div>
              
              <button 
                className="property-card-btn"
                onClick={() => navigate(`/properties/${property._id || property.id}`)}
              >
                View Details
              </button>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>No properties found.</p>
        )}
      </div>
    </div>
  );
}
