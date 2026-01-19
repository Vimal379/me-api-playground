import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/api";
import "../styles/form.css";

export default function ProfileEdit() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    education: "",
    skills: "",
    github: "",
    linkedin: "",
    portfolio: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load profile on mount
  useEffect(() => {
    getProfile()
      .then((data) => {
        setForm({
          name: data.name || "",
          email: data.email || "",
          education: data.education || "",
          skills: data.skills?.join(", ") || "",
          github: data.links?.github || "",
          linkedin: data.links?.linkedin || "",
          portfolio: data.links?.portfolio || "",
        });
      })
      .catch((err) => setMessage(err.message));
  }, []);

  // Input change handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await updateProfile({
        name: form.name,
        email: form.email,
        education: form.education,
        skills: form.skills.split(",").map((s) => s.trim()),
        links: {
          github: form.github,
          linkedin: form.linkedin,
          portfolio: form.portfolio,
        },
      });

      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Edit Profile</h2>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        required
      />
      <input
        name="education"
        value={form.education}
        onChange={handleChange}
        placeholder="Education"
      />
      <input
        name="skills"
        value={form.skills}
        onChange={handleChange}
        placeholder="Skills (comma separated)"
      />
      <input
        name="github"
        value={form.github}
        onChange={handleChange}
        placeholder="GitHub URL"
      />
      <input
        name="linkedin"
        value={form.linkedin}
        onChange={handleChange}
        placeholder="LinkedIn URL"
      />
      <input
        name="portfolio"
        value={form.portfolio}
        onChange={handleChange}
        placeholder="Portfolio URL"
      />

      <button disabled={loading}>
        {loading ? "Updating..." : "Update Profile"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}
