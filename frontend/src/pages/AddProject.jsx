import { useState } from "react";
import { createProject } from "../services/api";
import "../styles/form.css";

export default function AddProject() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    skillsUsed: "",
    links: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      await createProject({
        title: form.title,
        description: form.description,
        skillsUsed: form.skillsUsed.split(",").map(s => s.trim()),
        links: form.links.split(",").map(l => l.trim()),
      });

      setMsg("Project added successfully");
      setForm({ title: "", description: "", skillsUsed: "", links: "" });
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Project</h2>

      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />

      <input
        name="skillsUsed"
        value={form.skillsUsed}
        onChange={handleChange}
        placeholder="Skills (comma separated)"
      />

      <input
        name="links"
        value={form.links}
        onChange={handleChange}
        placeholder="Links (comma separated)"
      />

      <button disabled={loading}>
        {loading ? "Saving..." : "Add Project"}
      </button>

      {msg && <p>{msg}</p>}
    </form>
  );
}
