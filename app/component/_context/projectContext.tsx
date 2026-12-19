
"use client";

import { createContext, useEffect, useState } from "react";

export type Project = {
  id: number;
  name: string;
  client: string;
  startDate: string;
  dueDate: string;
  price: string;
  platform: string;
  description?: string;
};

type ProjectsContextType = {
  projects: Project[];
  addProject: (project: Project) => void;
};

export const ProjectsContext = createContext<ProjectsContextType | null>(null);

export function ProjectProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load projects from localStorage
  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem("projects");

      if (savedProjects) {
        const parsedProjects: Project[] = JSON.parse(savedProjects);
        setProjects(parsedProjects);
      }
    } catch (error) {
      console.error("Error loading projects:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save projects to localStorage
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem("projects", JSON.stringify(projects));
      console.log("Projects saved:", projects);
    } catch (error) {
      console.error("Error saving projects:", error);
    }
  }, [projects, isLoaded]);

  // Add a new project
  const addProject = (project: Project) => {
    setProjects((prevProjects) => [...prevProjects, project]);
  };

  return (
    <ProjectsContext.Provider value={{ projects, addProject }}>
      {children}
    </ProjectsContext.Provider>
  );
}
