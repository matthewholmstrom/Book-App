export default function ProfileView({ profile, onEdit }) {
  return (
    <div className="profile-card">
      <h2>{profile.name}</h2>

      <div className="profile-section">
        <strong>Favorite Books:</strong>
        <p>{profile.favoriteBooks}</p>
      </div>

      <div className="profile-section">
        <strong>Genres:</strong>
        <p>{profile.genres}</p>
      </div>

      <div className="profile-section">
        <strong>Interests:</strong>
        <p>{profile.interests}</p>
      </div>

      <div className="profile-section">
        <strong>Music:</strong>
        <p>{profile.music}</p>
      </div>

      <div className="profile-section">
        <strong>Goals:</strong>
        <p>{profile.goals}</p>
      </div>

      <button onClick={onEdit}>Edit Profile</button>
    </div>
  );
}