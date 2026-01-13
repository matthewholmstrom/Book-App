import { useState } from "react";

export default function CreateProfileForm({ onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    favoriteBooks: "",
    genres: "",
    interests: "",
    music: "",
    goals: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="profile-card">
      <h2>Create Your Profile</h2>

      <form className="profile-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="favoriteBooks" placeholder="Favorite Books" onChange={handleChange} />
        <input name="genres" placeholder="Favorite Genres" onChange={handleChange} />
        <input name="interests" placeholder="Interests" onChange={handleChange} />
        <input name="music" placeholder="Music" onChange={handleChange} />
        <textarea name="goals" placeholder="Goals" onChange={handleChange} />

        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}