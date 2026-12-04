export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "coding", label: "Coding" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const navIds = navItems.map((item) => item.id);
