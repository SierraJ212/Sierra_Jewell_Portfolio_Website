
import { useEffect, useState } from "react";
import { request } from "../api";
import { getImage } from "../imagesHelper.js.js";
import Card from "./Card.jsx";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request("/projects")
      .then((res) => setProjects(Array.isArray(res) ? res : res.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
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
    <div className="projects-page">
      <h2>My Projects</h2>
      <p>Academic Projects I worked on.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="projects-list" aria-busy={loading}>
        {loading ? (
          <div className="projects-placeholder">
            <p>Loading projects...</p>
          </div>
        ) : (
          projects.map((p, index) => (
            <Card
              key={p.id}
              image={getImage(p.image)}
              title={p.title}
              description={p.description}
              date={formatDate(p.completion)}
              priority={index === 0}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Projects;
