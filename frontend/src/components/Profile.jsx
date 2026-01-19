import { useEffect, useState } from "react";
import { getProfile } from "../services/api";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getProfile().then(setProfile).catch(console.error);
  }, []);

  if (!profile) return <p>Loading profile...</p>;

  return (
    <section className="card">
      <h2>{profile.name}</h2>
      <p>{profile.education}</p>

      <div className="skills">
        {profile.skills.map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="links">
        <a href={profile.links.github} target="_blank">GitHub</a>
        <a href={profile.links.linkedin} target="_blank">LinkedIn</a>
        <a href={profile.links.portfolio} target="_blank">Portfolio</a>
      </div>
    </section>
  );
}
