import { useEffect, useState } from "react";
import { getWork } from "../services/api";

export default function Work() {
  const [work, setWork] = useState([]);

  useEffect(() => {
    getWork().then(setWork).catch(console.error);
  }, []);

  return (
    <section className="card">
      <h3>Work Experience</h3>

      {work.map(w => (
        <div key={w._id} className="item">
          <h4>{w.role} @ {w.company}</h4>
          <small>{w.duration}</small>
          <p>{w.description}</p>
        </div>
      ))}
    </section>
  );
}
