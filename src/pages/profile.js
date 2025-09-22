import React, { useState } from "react";

export default function Profile() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = async () => {
    if (!username) return;
    setLoading(true);
    setError(null);
    setProfile(null);

    try {
      const res = await fetch(`https://lichess.org/api/user/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Lichess Profile</h2>
      <input
        type="text"
        placeholder="Enter username (e.g. MagnusCarlsen)"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button
        onClick={fetchProfile}
        style={{ padding: "8px 15px", backgroundColor: "#4CAF50", color: "white" }}
      >
        Fetch
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {profile && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px" }}>
          <h3>{profile.username}</h3>
          {profile.name && <p>Name: {profile.name}</p>}
          <p>Online: {profile.online ? "Yes" : "No"}</p>
          <p>Created: {new Date(profile.createdAt).toLocaleDateString()}</p>
          <h4>Ratings:</h4>
          <ul>
            {Object.entries(profile.perfs).map(([key, val]) => (
              <li key={key}>
                {key}: {val.rating} ({val.games} games)
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
