import { useEffect, useState } from "react";
import { getProjects } from "../services/api.js";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [skill, setSkill] = useState("");

  useEffect(() => {
    getProjects(skill).then(setProjects).catch(console.error);
  }, [skill]);

  return (
    <section className="card">
      <h3>Projects</h3>

      <input
        placeholder="Filter by skill (React, Node...)"
        value={skill}
        onChange={e => setSkill(e.target.value)}
      />

      {projects.map(p => (
        <div key={p._id} className="item">
          <h4>{p.title}</h4>
          <p>{p.description}</p>
          <small>{p.skillsUsed.join(", ")}</small>
          <br />
          <a href={p.links}>project Link</a>
        </div>
      ))}
    </section>
  );
}
