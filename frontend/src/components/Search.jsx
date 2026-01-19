import { useState } from "react";
import { searchAll } from "../services/api";

export default function Search() {
  const [q, setQ] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
    if (!q) return;
    const data = await searchAll(q);
    setResult(data);
  };

  return (
    <section className="card">
      <h3>Search</h3>

      <input
        placeholder="Search projects / skills"
        value={q}
        onChange={e => setQ(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}
    </section>
  );
}
