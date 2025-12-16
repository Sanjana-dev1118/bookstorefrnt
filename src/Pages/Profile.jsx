import React, { useState, useEffect } from "react";
import "./Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    place: "",
    email: "",
    phone: "",
    education: "",
  });

  // Load user details
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (user) {
      setProfile(user);
    }
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem("loggedInUser", JSON.stringify(profile));
    alert("Profile saved successfully ✅");
  };

  return (
    <div className="profile-page">
      <h2 className="profile-title">My Profile</h2>

      {/* Dummy Profile Image */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
        alt="profile"
        className="profile-pic"
      />

      {/* Profile Form */}
      <div className="profile-form">
        <input name="name" value={profile.name} onChange={handleChange} placeholder="Name" />
        <input name="age" value={profile.age} onChange={handleChange} placeholder="Age" />
        <input name="place" value={profile.place} onChange={handleChange} placeholder="Place" />
        <input name="email" value={profile.email} onChange={handleChange} placeholder="Email" />
        <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Phone" />
        <input name="contact details" value={profile.contactdetails} onChange={handleChange} placeholder="Contact Details" />
        <input name="education" value={profile.education} onChange={handleChange} placeholder="Education" />

        <button onClick={handleSave}>Save Profile</button>
      </div>
    </div>
  );
};

export default Profile;

