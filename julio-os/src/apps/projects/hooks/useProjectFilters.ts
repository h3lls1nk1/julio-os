import { useMemo, useState } from "react";

import { projects, projectCategories } from "../../../data/projects";

import type { ProjectCategory } from "../../../types/project";

export type CategoryFilter = ProjectCategory | "all";

function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function useProjectFilters() {
  const [query, setQuery] = useState("");

  const [category, setCategory] = useState<CategoryFilter>("all");

  const filteredProjects = useMemo(() => {
    const search = normalizeText(query);

    return projects.filter((project) => {
      const matchesCategory =
        category === "all" || project.category === category;

      const searchableContent = [
        project.name,
        project.description,
        projectCategories[project.category],
        ...project.technologies,
      ].join(" ");

      const matchesSearch = normalizeText(searchableContent).includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [query, category]);

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return {
    query,
    setQuery,
    category,
    setCategory,
    filteredProjects,
    resetFilters,
  };
}
