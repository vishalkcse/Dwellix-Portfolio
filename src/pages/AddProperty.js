import React, { useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import "./AddProperty.css";

export default function AddProperty() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const initialState = { title: "", price: "", location: "", description: "", image: "", type: "Apartment" };

  const [form, setForm] = useState(initialState);

  // Update form state on every keystroke
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();
    
    // Send data to backend API
    try {
      const res = await fetch("https://dwellix-portfolio-1.onrender.com/api/listing/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          userEmail: user.email,
          image: form.image || "https://images.pexels.com/photos/259950/pexels-photo-259950.jpeg"
        }),
      });

      if (res.ok) {
        alert("Property listed on the server! 🎉");
        navigate("/properties");
      } else {
        alert("Error saving to server.");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server.");
    }
  }

  if (!user) return <div className="about-container"><h1>Please login to post.</h1></div>;

  return (
    <div className="add-property-container">
      <h2>Post a New Property</h2>
      <p style={{ textAlign: 'center', marginBottom: '20px', color: '#64748b' }}>Reach thousands of buyers in seconds.</p>
      
      <form onSubmit={handleSubmit} className="add-property-form">
        <label>Property Title</label>
        <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Modern 3BHK Apartment" required />
        
        <label>Property Type</label>
        <select name="type" value={form.type || "Apartment"} onChange={handleChange} required>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Plot">Plot</option>
        </select>

        <label>Price (Lakhs)</label>
        <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="e.g. 85" required />
        
        <label>Location</label>
        <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Bandra, Mumbai" required />
        
        <label>Property Photo</label>
        <input 
          type="file" 
          accept="image/*" 
          id="property-img-input"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
              setForm(prevForm => ({ ...prevForm, image: reader.result }));
            };
            if (file) reader.readAsDataURL(file);
          }}
        />
        <label htmlFor="property-img-input" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '12px', background: '#f1f5f9', borderRadius: '8px', cursor: 'pointer', border: '2px dashed #cbd5e1' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
          Upload Photo
        </label>
        {form.image && form.image.startsWith('data:image') && <p style={{ fontSize: '0.8rem', color: '#10b981', textAlign: 'center' }}>✓ Photo attached!</p>}
        
        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows="4" placeholder="Tell us about the property features..." />
        
        <button type="submit">Publish Property</button>
      </form>
    </div>
  );
}
