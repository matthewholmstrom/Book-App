import React, { useEffect, useState, useRef } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "../styles/userprofilepage.css";

export default function UserProfilePage() {
  const myUserId = localStorage.getItem("userId");
  const fileInputRef = useRef(null);

  const emptyProfile = {
    profilePicture: "",
    first_name: "",
    last_name: "",
    username: "",
    aboutMe: "",
    interests: "",
    favoriteBooks: "",
    favoriteGenre: "",
    favoriteMusic: "",
    miscellaneous: "",
    profileFile: null, // for sending file to server
  };

  const [myProfile, setMyProfile] = useState(emptyProfile);
  const [otherProfile, setOtherProfile] = useState(emptyProfile);
  const [searchUsername, setSearchUsername] = useState("");
  const [editingSection, setEditingSection] = useState(null);
  const [message, setMessage] = useState("");

  // ------------------------- LOAD MY PROFILE -------------------------
  useEffect(() => {
    if (!myUserId) return;
    fetch(`/api/users/${myUserId}`)
      .then((res) => res.json())
      .then((data) => setMyProfile({ ...data, profileFile: null }))
      .catch(() => setMessage("Failed to load profile"));
  }, [myUserId]);

  // ------------------------- SEARCH USER -------------------------
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchUsername.trim()) return;

    try {
      const res = await fetch(`/api/users/username/${searchUsername}`);
      if (!res.ok) return alert("User not found");

      const { userId } = await res.json();
      const profileRes = await fetch(`/api/users/${userId}`);
      const profileData = await profileRes.json();
      setOtherProfile(profileData);
    } catch {
      alert("Search failed");
    }
  };

  // ------------------------- SAVE PROFILE -------------------------
  const saveProfile = async () => {
    const formData = new FormData();

    formData.append("first_name", myProfile.first_name);
    formData.append("last_name", myProfile.last_name);
    formData.append("aboutMe", myProfile.aboutMe);
    formData.append("interests", myProfile.interests);
    formData.append("favoriteBooks", myProfile.favoriteBooks);
    formData.append("favoriteGenre", myProfile.favoriteGenre);
    formData.append("favoriteMusic", myProfile.favoriteMusic);
    formData.append("miscellaneous", myProfile.miscellaneous);

    if (myProfile.profileFile) {
      formData.append("profilePicture", myProfile.profileFile);
    }

    try {
      const res = await fetch(`/api/users/${myUserId}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) throw new Error();

      // Fetch updated profile
      const updatedProfile = await fetch(`/api/users/${myUserId}`).then((r) =>
        r.json()
      );
      setMyProfile({ ...updatedProfile, profileFile: null });
      setEditingSection(null);
      setMessage("Profile updated");
    } catch {
      setMessage("Save failed");
    }
  };

  // ------------------------- IMAGE UPLOAD -------------------------
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Only accept certain file types
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, JPEG, PNG, or GIF files are allowed!");
      return;
    }

    // Save file for FormData
    setMyProfile((prev) => ({ ...prev, profileFile: file }));
    // For immediate preview, create temporary URL
    const previewUrl = URL.createObjectURL(file);
    setMyProfile((prev) => ({ ...prev, profilePicture: previewUrl }));
  };

  // ------------------------- RENDER PROFILE -------------------------
  const renderProfile = (profile, editable) => (
    <>
      <div className="profile-card">
        {profile.profilePicture && (
          <img src={profile.profilePicture} alt="Profile" />
        )}
        {editable && (
          <>
            <button
              className="main-button"
              onClick={() => fileInputRef.current.click()}
            >
              Upload Picture
            </button>
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleImageUpload}
            />
          </>
        )}
      </div>

      {[
        ["About Me", "aboutMe"],
        ["Interests", "interests"],
        ["Favorite Books", "favoriteBooks"],
        ["Favorite Genre", "favoriteGenre"],
        ["Favorite Music", "favoriteMusic"],
        ["Miscellaneous", "miscellaneous"],
      ].map(([label, key]) => (
        <div className="profile-card fixed-width" key={key}>
          <div className="profile-card-header">
            <h3>{label}</h3>
            {editable && (
              <button
                className="icon-button"
                onClick={() =>
                  editingSection === key
                    ? (saveProfile(), setEditingSection(null))
                    : setEditingSection(key)
                }
              >
                {editingSection === key ? "💾" : "✏️"}
              </button>
            )}
          </div>
          {editingSection === key && editable ? (
            <textarea
              value={profile[key]}
              onChange={(e) =>
                setMyProfile({ ...myProfile, [key]: e.target.value })
              }
            />
          ) : (
            <p>{profile[key] || "—"}</p>
          )}
        </div>
      ))}
    </>
  );

  return (
    <div className="dashboard-page">
      <Header />
      <div className="dashboard-container">
        <Sidebar />
        <main className="dashboard-content">
          <div className="userprofile-wrapper">
            <div className="profile-columns">
              {/* MY PROFILE */}
              <div className="profile-column">
                <h2 className="profile-title">My Profile</h2>
                {renderProfile(myProfile, true)}
              </div>

              {/* OTHER USER */}
              <div className="profile-column">
                <h2 className="profile-title">Search User</h2>
                <form className="search-form" onSubmit={handleSearch}>
                  <input
                    placeholder="Search username"
                    value={searchUsername}
                    onChange={(e) => setSearchUsername(e.target.value)}
                  />
                  <button>Search</button>
                </form>
                {otherProfile.username ? (
                  renderProfile(otherProfile, false)
                ) : (
                  <p style={{ textAlign: "center" }}>Search to view profile</p>
                )}
              </div>
            </div>
            {message && <p className="profile-message">{message}</p>}
          </div>
        </main>
      </div>
    </div>
  );
}