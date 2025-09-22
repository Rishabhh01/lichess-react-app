import React, { useEffect, useState } from "react";

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTournaments() {
      try {
        const res = await fetch("https://lichess.org/api/tournament");
        const data = await res.json();
        setTournaments(data.created || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchTournaments();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upcoming Lichess Tournaments</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {tournaments.map((tournament) => (
            <li key={tournament.id}>
              <strong>{tournament.fullName}</strong> - Starts at{" "}
              {new Date(tournament.startsAt).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
