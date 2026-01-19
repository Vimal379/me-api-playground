const API = import.meta.env.VITE_API_URL;

/* =================  PROFILE ================= */

export const getProfile = async () => {
  const res = await fetch(`${API}/profile`);
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
};


export const updateProfile = async (profileData) => {
  const res = await fetch(`${API}/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profileData),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || "Failed to update profile");
  }

  return res.json();
};


/* ================= PROJECT APIs ================= */


export const getProjects = async (skill = "") => {
  const url = skill
    ? `${API}/projects?skill=${skill}`
    : `${API}/projects`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
};


export const createProject = async (projectData) => {
  const res = await fetch(`${API}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(projectData),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to create project");
  }

  return res.json();
};


/* ================= WORK APIs ================= */

export const createWork = async (workData) => {
  const res = await fetch(`${API}/work`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(workData),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to add work");
  }

  return res.json();
};

export const getWork = async () => {
  const res = await fetch(`${API}/work`);
  if (!res.ok) throw new Error("Failed to fetch work");
  return res.json();
};

export const searchAll = async (q) => {
  const res = await fetch(`${API}/search?q=${q}`);
  if (!res.ok) throw new Error("Search failed");
  return res.json();
};
