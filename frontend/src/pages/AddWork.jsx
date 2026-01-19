import { useState } from "react";
import { createWork } from "../services/api";
import "../styles/form.css";

export default function AddWork() {
  const [form, setForm] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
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
      await createWork(form);
      setMsg("Work experience added");
      setForm({ company: "", role: "", duration: "", description: "" });
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Work Experience</h2>

      <input
        name="company"
        value={form.company}
        onChange={handleChange}
        placeholder="Company"
        required
      />

      <input
        name="role"
        value={form.role}
        onChange={handleChange}
        placeholder="Role"
      />

      <input
        name="duration"
        value={form.duration}
        onChange={handleChange}
        placeholder="Duration (e.g. 2024–2025)"
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <button disabled={loading}>
        {loading ? "Saving..." : "Add Work"}
      </button>

      {msg && <p>{msg}</p>}
    </form>
  );
}
