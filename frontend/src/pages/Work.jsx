import { useEffect, useState } from "react";
import { getWork } from "../services/api";
import "../styles/list.css";

export default function Work() {
  const [work, setWork] = useState([]);

  useEffect(() => {
    getWork().then(setWork);
  }, []);

  return (
    <div className="list">
      <h2>Work Experience</h2>

      {work.map((w) => (
        <div key={w._id} className="card">
          <h3>{w.company}</h3>
          <strong>{w.role}</strong>
          <p>{w.duration}</p>
          <p>{w.description}</p>
        </div>
      ))}
    </div>
  );
}
