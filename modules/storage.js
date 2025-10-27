export const Storage = (() => {
  const saveProjects = (projects) => {
    localStorage.setItem("projects", JSON.stringify(projects));
  };

  const loadProjects = () => {
    const stored = localStorage.getItem("projects");
    return stored ? JSON.parse(stored) : [];
  };

  return { saveProjects, loadProjects };
})();
