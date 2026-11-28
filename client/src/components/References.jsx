import { useEffect, useState } from "react";
import { request } from "../api";

function References() {
  const [references, setReferences] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/references")
      .then((res) => setReferences(Array.isArray(res) ? res : res.data))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h2>References</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {references.length === 0 && !error && <p>No references yet.</p>}
      {references.map((r) => (
        <div key={r.id}>
          <p>"{r.testimonial}"</p>
          <p>
            <strong>{r.name}</strong>
            {r.position && `, ${r.position}`}
            {r.company && `, ${r.company}`}
          </p>
        </div>
      ))}
            <hr></hr>
      <h2>Image Credits</h2>
      <p><a href="https://www.vecteezy.com/free-png/data">Data PNGs by Vecteezy</a></p>
      <p><a href="https://www.vecteezy.com/free-png/pet-logo">Pet Logo PNGs by Vecteezy</a></p>
      <p><a href="https://www.vecteezy.com/free-png/laptop-logo">Laptop Logo PNGs by Vecteezy</a></p>
      <p><a href="https://www.vecteezy.com/free-png/java-logo">Java Logo PNGs by Vecteezy</a></p>
      <p><a href="https://www.vecteezy.com/free-png/database-logo">Database Logo PNGs by Vecteezy</a></p>
      <p><a href="https://www.vecteezy.com/free-png/programming">Centennial College Logo</a></p>
    </div>
  );
}

export default References;