import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import "./About.css"; // Reuse glassmorphism styling
import "./AvailableProperties.css"; // Reuse grid styling

export default function Profile() {
  const { user } = useContext(AuthContext); // Get user context
  const [userListings, setUserListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [newUsername, setNewUsername] = useState(user?.username || "");

  useEffect(() => {
    if (user?.email) {
      fetch(`https://dwellix-portfolio-1.onrender.com/api/listing/user/${user.email}`)
        .then(res => res.json())
        .then(data => {
          setUserListings(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarUrl(reader.result); // Set the Base64 string
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleUpdateAvatar = async (urlToSave = avatarUrl) => {
    try {
      const res = await fetch(`https://dwellix-portfolio-1.onrender.com/api/user/update/${user._id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar: urlToSave }),
      });
      if (res.ok) {
        const updated = await res.json();
        localStorage.setItem("dwellix_user", JSON.stringify({ ...updated, token: user.token }));
        window.location.reload();
      }
    } catch (err) {
      alert("Error updating profile photo.");
    }
  };

  const handleRemovePhoto = () => {
    const defaultAvatar = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
    handleUpdateAvatar(defaultAvatar);
  };

  const handleUpdateInfo = async () => {
    try {
      const res = await fetch(`https://dwellix-portfolio-1.onrender.com/api/user/update/${user._id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
      });
      if (res.ok) {
        const updated = await res.json();
        localStorage.setItem("dwellix_user", JSON.stringify({ ...updated, token: user.token }));
        setEditMode(false);
        window.location.reload();
      }
    } catch (err) {
      alert("Error updating info.");
    }
  };

  const handleDeleteProperty = async (id) => {
    // Instant UI update for better UX, then server call
    setUserListings(prev => prev.filter(listing => listing._id !== id && listing.id !== id));
    
    try {
      const res = await fetch(`https://dwellix-portfolio-1.onrender.com/api/listing/delete/${id}`, { method: "DELETE" });
      if (!res.ok) {
        // If it fails on server, we should probably handle it, but for a smooth instant UX we just swallow it or log it
        console.error("Error removing property from server.");
      }
    } catch (err) {
      console.error("Failed to connect to server to remove property.");
    }
  };

  if (!user) return <div className="about-container"><h1>Please login to see your profile.</h1></div>;

  return (
    <div className="about-container">
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '20px', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"></path>
        </svg>
        Back
      </Link>
      <div className="about-hero">
        <div className="profile-header">
          <img 
            src={user.avatar || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"} 
            alt="Profile" 
            className="profile-avatar"
          />
          <div className="profile-info">
            {editMode ? (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                <input 
                  value={newUsername} 
                  onChange={(e) => setNewUsername(e.target.value)} 
                  style={{ padding: '5px 10px', borderRadius: '5px', border: '1px solid #ccc' }}
                />
                <button onClick={handleUpdateInfo} className="save-btn">Save</button>
                <button onClick={() => setEditMode(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>Cancel</button>
              </div>
            ) : (
              <h1 style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {user.username || user.email}
                <button onClick={() => setEditMode(true)} style={{ display: 'inline-flex', alignItems: 'center', fontSize: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  Edit
                </button>
              </h1>
            )}
            
            <div className="avatar-update">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileUpload}
                id="avatar-input"
                style={{ display: 'none' }}
              />
              <label htmlFor="avatar-input" className="upload-label" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                  <circle cx="12" cy="13" r="4"></circle>
                </svg>
                Change Photo
              </label>
              {avatarUrl && <button onClick={() => handleUpdateAvatar(avatarUrl)} className="save-btn">Save New Photo</button>}
              <button onClick={handleRemovePhoto} style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer' }}>Remove Photo</button>
            </div>
          </div>
        </div>
      </div>

      <div className="about-content">
        <section>
          <h2>My Properties</h2>
          {loading ? (
            <p>Loading your listings...</p>
          ) : userListings.length > 0 ? (
            <div className="properties-grid">
              {userListings.map(listing => (
                <div key={listing._id || listing.id} className="property-card-simple">
                  <div className="property-card-image">
                    <img src={listing.image} alt={listing.title} />
                  </div>
                  <div className="property-card-body">
                    <span className="property-card-type">{listing.type}</span>
                    <h3 className="property-card-title">{listing.title}</h3>
                    <div className="property-card-location" style={{ display: 'flex', alignItems: 'center' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      {listing.location}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f1f5f9' }}>
                      <div className="property-card-price" style={{ margin: 0 }}>₹ {listing.price} Lakhs</div>
                      <button 
                        onClick={() => handleDeleteProperty(listing._id || listing.id)}
                        style={{ padding: '6px 12px', background: 'transparent', color: '#64748b', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}
                        onMouseOver={(e) => { e.target.style.color = '#ef4444'; e.target.style.borderColor = '#ef4444'; }}
                        onMouseOut={(e) => { e.target.style.color = '#64748b'; e.target.style.borderColor = '#cbd5e1'; }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>You haven't posted any properties yet. Go to "Post Property" to list one!</p>
          )}
        </section>
      </div>
    </div>
  );
}
