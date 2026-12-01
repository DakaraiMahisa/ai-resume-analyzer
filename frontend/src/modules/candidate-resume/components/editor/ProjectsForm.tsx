import { useState } from "react";
import { Button, Card, Input, Label, Textarea } from "@/components/ui";
import type { Project } from "@/modules/candidate-resume/types/candidate-resume.types";

type ProjectsFormProps = {
  projects: Project[];
  readOnly?: boolean;
  onChange: (projects: Project[]) => void;
};

function createEmptyProject(): Project {
  return {
    name: "",
    role: null,
    description: null,
    technologies: [],
    achievements: [],
    projectUrl: null,
    startDate: null,
    endDate: null,
    currentlyWorking: false,
  };
}

export function ProjectsForm({
  projects,
  readOnly = false,
  onChange,
}: ProjectsFormProps) {
  const [technologyInputs, setTechnologyInputs] = useState<
    Record<number, string>
  >({});

  const [achievementInputs, setAchievementInputs] = useState<
    Record<number, string>
  >({});

  const updateProject = (index: number, updates: Partial<Project>) => {
    onChange(
      projects.map((project, projectIndex) =>
        projectIndex === index ? { ...project, ...updates } : project,
      ),
    );
  };

  const addProject = () => {
    onChange([...projects, createEmptyProject()]);
  };

  const removeProject = (index: number) => {
    onChange(projects.filter((_, projectIndex) => projectIndex !== index));

    setTechnologyInputs((previous) => {
      const next = { ...previous };
      delete next[index];
      return next;
    });

    setAchievementInputs((previous) => {
      const next = { ...previous };
      delete next[index];
      return next;
    });
  };

  const addTechnology = (index: number) => {
    const value = (technologyInputs[index] ?? "").trim();
    if (!value) return;

    const current = projects[index].technologies ?? [];

    if (
      current.some(
        (technology) => technology.toLowerCase() === value.toLowerCase(),
      )
    ) {
      return;
    }

    updateProject(index, {
      technologies: [...current, value],
    });

    setTechnologyInputs((previous) => ({
      ...previous,
      [index]: "",
    }));
  };

  const removeTechnology = (projectIndex: number, technologyIndex: number) => {
    const current = projects[projectIndex].technologies ?? [];

    updateProject(projectIndex, {
      technologies: current.filter((_, index) => index !== technologyIndex),
    });
  };

  const addAchievement = (index: number) => {
    const value = (achievementInputs[index] ?? "").trim();
    if (!value) return;

    const current = projects[index].achievements ?? [];

    updateProject(index, {
      achievements: [...current, value],
    });

    setAchievementInputs((previous) => ({
      ...previous,
      [index]: "",
    }));
  };

  const removeAchievement = (
    projectIndex: number,
    achievementIndex: number,
  ) => {
    const current = projects[projectIndex].achievements ?? [];

    updateProject(projectIndex, {
      achievements: current.filter((_, index) => index !== achievementIndex),
    });
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Projects</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Showcase projects you've built, your contributions, and the
            technologies you've used.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addProject}>
            Add project
          </Button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">No projects added yet.</p>

          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addProject}
            >
              Add your first project
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Project {index + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeProject(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Project name</Label>
                  <Input
                    value={project.name}
                    onChange={(event) =>
                      updateProject(index, { name: event.target.value })
                    }
                    placeholder="e.g. AI Resume Analyzer"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Your role</Label>
                  <Input
                    value={project.role ?? ""}
                    onChange={(event) =>
                      updateProject(index, {
                        role: event.target.value || null,
                      })
                    }
                    placeholder="e.g. Backend Developer"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Project URL</Label>
                  <Input
                    type="url"
                    value={project.projectUrl ?? ""}
                    onChange={(event) =>
                      updateProject(index, {
                        projectUrl: event.target.value || null,
                      })
                    }
                    placeholder="https://github.com/username/project"
                    maxLength={500}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Start date</Label>
                  <Input
                    type="date"
                    value={project.startDate ?? ""}
                    onChange={(event) =>
                      updateProject(index, {
                        startDate: event.target.value || null,
                      })
                    }
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>End date</Label>
                  <Input
                    type="date"
                    value={project.endDate ?? ""}
                    onChange={(event) =>
                      updateProject(index, {
                        endDate: event.target.value || null,
                      })
                    }
                    disabled={readOnly || project.currentlyWorking}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={project.currentlyWorking}
                  onChange={(event) => {
                    const currentlyWorking = event.target.checked;

                    updateProject(index, {
                      currentlyWorking,
                      ...(currentlyWorking ? { endDate: null } : {}),
                    });
                  }}
                  disabled={readOnly}
                  className="h-4 w-4 rounded border-border accent-brand"
                />
                I am currently working on this project
              </label>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={project.description ?? ""}
                  onChange={(event) =>
                    updateProject(index, {
                      description: event.target.value || null,
                    })
                  }
                  placeholder="Describe the project, its purpose, and your contribution..."
                  maxLength={3000}
                  rows={4}
                  disabled={readOnly}
                />
              </div>

              <div className="space-y-3">
                <Label>Technologies used</Label>

                {(project.technologies ?? []).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {(project.technologies ?? []).map(
                      (technology, technologyIndex) => (
                        <span
                          key={`${technology}-${technologyIndex}`}
                          className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-text-primary"
                        >
                          {technology}

                          {!readOnly && (
                            <button
                              type="button"
                              onClick={() =>
                                removeTechnology(index, technologyIndex)
                              }
                              className="text-text-secondary hover:text-danger"
                              aria-label={`Remove ${technology}`}
                            >
                              ×
                            </button>
                          )}
                        </span>
                      ),
                    )}
                  </div>
                )}

                {!readOnly && (
                  <div className="flex gap-2">
                    <Input
                      value={technologyInputs[index] ?? ""}
                      onChange={(event) =>
                        setTechnologyInputs((previous) => ({
                          ...previous,
                          [index]: event.target.value,
                        }))
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addTechnology(index);
                        }
                      }}
                      placeholder="e.g. Java, Spring Boot, PostgreSQL"
                      maxLength={100}
                    />

                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => addTechnology(index)}
                    >
                      Add
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Label>Key achievements</Label>

                {(project.achievements ?? []).length > 0 && (
                  <ul className="space-y-2">
                    {(project.achievements ?? []).map(
                      (achievement, achievementIndex) => (
                        <li
                          key={achievementIndex}
                          className="flex items-start gap-2 rounded-md border border-border p-3"
                        >
                          <span className="flex-1 text-sm text-text-primary">
                            {achievement}
                          </span>

                          {!readOnly && (
                            <button
                              type="button"
                              onClick={() =>
                                removeAchievement(index, achievementIndex)
                              }
                              className="text-sm text-danger hover:underline"
                            >
                              Remove
                            </button>
                          )}
                        </li>
                      ),
                    )}
                  </ul>
                )}

                {!readOnly && (
                  <div className="flex gap-2">
                    <Input
                      value={achievementInputs[index] ?? ""}
                      onChange={(event) =>
                        setAchievementInputs((previous) => ({
                          ...previous,
                          [index]: event.target.value,
                        }))
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addAchievement(index);
                        }
                      }}
                      placeholder="Describe a measurable contribution..."
                      maxLength={500}
                    />

                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => addAchievement(index)}
                    >
                      Add
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
