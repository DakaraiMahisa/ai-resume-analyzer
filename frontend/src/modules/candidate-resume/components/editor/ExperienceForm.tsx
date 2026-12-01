import { Card, Input, Label, Button, Textarea } from "@/components/ui";
import type { EmploymentType } from "@/modules/career/types/experience.types";
import type { Experience } from "@/modules/candidate-resume/types/candidate-resume.types";

type ExperienceFormProps = {
  experience: Experience[];
  readOnly?: boolean;
  onChange: (experience: Experience[]) => void;
};

const employmentTypes: { value: EmploymentType; label: string }[] = [
  { value: "FULL_TIME", label: "Full-time" },
  { value: "PART_TIME", label: "Part-time" },
  { value: "CONTRACT", label: "Contract" },
  { value: "INTERNSHIP", label: "Internship" },
  { value: "FREELANCE", label: "Freelance" },
  { value: "SELF_EMPLOYED", label: "Self-employed" },
  { value: "TEMPORARY", label: "Temporary" },
  { value: "OTHER", label: "Other" },
];

function createEmptyExperience(): Experience {
  return {
    companyName: "",
    jobTitle: "",
    employmentType: null,
    location: null,
    startDate: null,
    endDate: null,
    currentlyWorking: false,
    description: null,
    achievements: [],
  };
}

export function ExperienceForm({
  experience,
  readOnly = false,
  onChange,
}: ExperienceFormProps) {
  const updateExperience = (index: number, updates: Partial<Experience>) => {
    onChange(
      experience.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...updates } : item,
      ),
    );
  };

  const addExperience = () => {
    onChange([...experience, createEmptyExperience()]);
  };

  const removeExperience = (index: number) => {
    onChange(experience.filter((_, itemIndex) => itemIndex !== index));
  };

  const addAchievement = (index: number) => {
    const current = experience[index].achievements ?? [];

    updateExperience(index, {
      achievements: [...current, ""],
    });
  };

  const updateAchievement = (
    experienceIndex: number,
    achievementIndex: number,
    value: string,
  ) => {
    const current = [...(experience[experienceIndex].achievements ?? [])];
    current[achievementIndex] = value;

    updateExperience(experienceIndex, {
      achievements: current,
    });
  };

  const removeAchievement = (
    experienceIndex: number,
    achievementIndex: number,
  ) => {
    const current = (experience[experienceIndex].achievements ?? []).filter(
      (_, index) => index !== achievementIndex,
    );

    updateExperience(experienceIndex, {
      achievements: current,
    });
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Work Experience
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Add your employment history, responsibilities, and achievements.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addExperience}>
            Add experience
          </Button>
        )}
      </div>

      {experience.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">
            No work experience added yet.
          </p>
          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addExperience}
            >
              Add your first experience
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {experience.map((item, index) => (
            <div
              key={index}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Experience {index + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeExperience(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Job title</Label>
                  <Input
                    value={item.jobTitle}
                    onChange={(event) =>
                      updateExperience(index, {
                        jobTitle: event.target.value,
                      })
                    }
                    placeholder="e.g. Java Backend Developer"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Company name</Label>
                  <Input
                    value={item.companyName}
                    onChange={(event) =>
                      updateExperience(index, {
                        companyName: event.target.value,
                      })
                    }
                    placeholder="e.g. ABC Technologies"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Employment type</Label>
                  <select
                    value={item.employmentType ?? ""}
                    onChange={(event) =>
                      updateExperience(index, {
                        employmentType: event.target.value
                          ? (event.target.value as EmploymentType)
                          : null,
                      })
                    }
                    disabled={readOnly}
                    className="w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="">Select employment type</option>
                    {employmentTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={item.location ?? ""}
                    onChange={(event) =>
                      updateExperience(index, {
                        location: event.target.value || null,
                      })
                    }
                    placeholder="e.g. Coimbatore, India"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Start date</Label>
                  <Input
                    type="date"
                    value={item.startDate ?? ""}
                    onChange={(event) =>
                      updateExperience(index, {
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
                    value={item.endDate ?? ""}
                    onChange={(event) =>
                      updateExperience(index, {
                        endDate: event.target.value || null,
                      })
                    }
                    disabled={readOnly || item.currentlyWorking}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={item.currentlyWorking}
                  onChange={(event) => {
                    const currentlyWorking = event.target.checked;

                    updateExperience(index, {
                      currentlyWorking,
                      ...(currentlyWorking ? { endDate: null } : {}),
                    });
                  }}
                  disabled={readOnly}
                  className="h-4 w-4 rounded border-border accent-brand"
                />
                I currently work here
              </label>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={item.description ?? ""}
                  onChange={(event) =>
                    updateExperience(index, {
                      description: event.target.value || null,
                    })
                  }
                  placeholder="Describe your responsibilities and the work you performed..."
                  maxLength={3000}
                  rows={4}
                  disabled={readOnly}
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label>Key achievements</Label>

                  {!readOnly && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => addAchievement(index)}
                    >
                      Add achievement
                    </Button>
                  )}
                </div>

                {(item.achievements ?? []).length === 0 ? (
                  <p className="text-sm text-text-secondary">
                    No achievements added.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {(item.achievements ?? []).map(
                      (achievement, achievementIndex) => (
                        <div
                          key={achievementIndex}
                          className="flex items-center gap-2"
                        >
                          <Input
                            value={achievement}
                            onChange={(event) =>
                              updateAchievement(
                                index,
                                achievementIndex,
                                event.target.value,
                              )
                            }
                            placeholder="e.g. Improved API response time by 30%"
                            maxLength={500}
                            disabled={readOnly}
                          />

                          {!readOnly && (
                            <Button
                              type="button"
                              variant="danger"
                              size="sm"
                              onClick={() =>
                                removeAchievement(index, achievementIndex)
                              }
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                      ),
                    )}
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
