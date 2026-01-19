import { useEffect, useState } from "react";
import { getProjects } from "../services/api";
import "../styles/list.css";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [skill, setSkill] = useState("");

  useEffect(() => {
    getProjects(skill).then(setProjects);
  }, [skill]);

  return (
    <div className="list">
      <h2>Projects</h2>

      <input
        placeholder="Filter by skill (e.g. react)"
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
      />

      {projects.map((p) => (
        <div key={p._id} className="card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>

          <div className="tags">
            {p.skillsUsed?.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>

          {p.links?.map((l, i) => (
            <a key={i} href={l} target="_blank">Link {i + 1}</a>
          ))}
        </div>
      ))}
    </div>
  );
}
