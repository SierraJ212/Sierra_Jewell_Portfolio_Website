import { useEffect, useState } from "react";
import { request } from "../api";
import { getImage } from "../imagesHelper.js.js";
import Card from "./Card.jsx";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/projects")
      .then((res) => setProjects(Array.isArray(res) ? res : res.data))
      .catch((e) => setError(e.message));
  }, []);

  function formatDate(value) {
    if (!value) return "";
    return new Date(value).toLocaleDateString("en-CA", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  return (
    <div>
      <h2>My Projects</h2>
      <p>Academic Projects I worked on.</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {projects.map((p) => (
        <Card
          key={p.id}
          image={getImage(p.image)}
          title={p.title}
          description={p.description}
          date={formatDate(p.completion)}
        />
      ))}
    </div>
  );
}

export default Projects;