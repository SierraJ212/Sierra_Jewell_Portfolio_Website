import { useEffect, useState } from "react";
import { request } from "../api";
import { getImage } from "../imagesHelper.js.js";
import Card from "./Card.jsx";

function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/services")
      .then((res) => setServices(Array.isArray(res) ? res : res.data))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h2>Services</h2>
      <p>Services that I offer.</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {services.map((s) => (
        <Card
          key={s.id}
          image={getImage(s.image)}
          title={s.title}
          description={s.description}
          date={new Date().getFullYear()}
        />
      ))}
    </div>
  );
}

export default Services;