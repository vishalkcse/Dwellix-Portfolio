import React from "react";

export default function SearchBar({ searchTerm, setSearchTerm, typeFilter, setTypeFilter, budgetFilter, setBudgetFilter, dropdownOpen, setDropdownOpen, dropdownRef, types }) {
  return (
    <div className="search-section">
      <div className="search-field">
        <label>Location</label>
        <input
          type="text"
          placeholder="City..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="search-field" ref={dropdownRef}>
        <label>Type</label>
        <div className={`custom-dropdown ${dropdownOpen ? 'active' : ''}`} onClick={() => setDropdownOpen(!dropdownOpen)}>
          <div className="dropdown-selected">
            {typeFilter === "All" ? "All Types" : typeFilter}
            <span className="dropdown-arrow"></span>
          </div>
          {dropdownOpen && (
            <div className="dropdown-menu">
              {types.map(type => (
                <div 
                  key={type} 
                  className={`dropdown-item ${typeFilter === type ? 'active' : ''}`}
                  onClick={() => {
                    setTypeFilter(type);
                    setDropdownOpen(false);
                  }}
                >
                  {type === "All" ? "All Types" : type}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="search-field">
        <label>Budget (Lakhs)</label>
        <input
          type="number"
          placeholder="Max Budget"
          value={budgetFilter}
          onChange={(e) => setBudgetFilter(e.target.value)}
        />
      </div>
    </div>
  );
}
