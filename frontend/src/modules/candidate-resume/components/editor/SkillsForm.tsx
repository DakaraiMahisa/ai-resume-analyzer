import { Card, Input, Label, Button } from "@/components/ui";

import type {
  Skill,
  SkillCategory,
} from "@/modules/candidate-resume/types/candidate-resume.types";

import type { ProficiencyLevel } from "@/modules/career/types/skill.types";

interface SkillsFormProps {
  skills: SkillCategory[];
  readOnly?: boolean;
  onChange: (skills: SkillCategory[]) => void;
}

const PROFICIENCY_LEVELS: {
  value: ProficiencyLevel;
  label: string;
}[] = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert" },
];

export function SkillsForm({
  skills,
  readOnly = false,
  onChange,
}: SkillsFormProps) {
  const handleCategoryNameChange = (
    categoryIndex: number,
    categoryName: string,
  ) => {
    onChange(
      skills.map((category, index) =>
        index === categoryIndex ? { ...category, categoryName } : category,
      ),
    );
  };

  const handleAddCategory = () => {
    onChange([
      ...skills,
      {
        categoryName: "",
        skills: [],
      },
    ]);
  };

  const handleRemoveCategory = (categoryIndex: number) => {
    onChange(skills.filter((_, index) => index !== categoryIndex));
  };

  const handleAddSkill = (categoryIndex: number) => {
    onChange(
      skills.map((category, index) =>
        index === categoryIndex
          ? {
              ...category,
              skills: [
                ...category.skills,
                {
                  name: "",
                  proficiencyLevel: null,
                  yearsOfExperience: null,
                },
              ],
            }
          : category,
      ),
    );
  };

  const handleRemoveSkill = (categoryIndex: number, skillIndex: number) => {
    onChange(
      skills.map((category, index) =>
        index === categoryIndex
          ? {
              ...category,
              skills: category.skills.filter(
                (_, itemIndex) => itemIndex !== skillIndex,
              ),
            }
          : category,
      ),
    );
  };

  const handleSkillChange = (
    categoryIndex: number,
    skillIndex: number,
    updatedSkill: Skill,
  ) => {
    onChange(
      skills.map((category, index) =>
        index === categoryIndex
          ? {
              ...category,
              skills: category.skills.map((skill, itemIndex) =>
                itemIndex === skillIndex ? updatedSkill : skill,
              ),
            }
          : category,
      ),
    );
  };

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-text-primary">Skills</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Organize your technical and professional skills into categories.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" variant="secondary" onClick={handleAddCategory}>
            Add category
          </Button>
        )}
      </div>

      {skills.length === 0 ? (
        <p className="mt-6 text-sm text-text-secondary">
          No skill categories added yet.
        </p>
      ) : (
        <div className="mt-6 space-y-6">
          {skills.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="rounded-lg border border-border p-4"
            >
              <div className="flex flex-wrap items-end gap-3">
                <div className="min-w-0 flex-1 space-y-2">
                  <Label htmlFor={`skill-category-${categoryIndex}`}>
                    Category name
                  </Label>
                  <Input
                    id={`skill-category-${categoryIndex}`}
                    value={category.categoryName}
                    placeholder="e.g. Backend Development"
                    maxLength={100}
                    disabled={readOnly}
                    onChange={(event) =>
                      handleCategoryNameChange(
                        categoryIndex,
                        event.target.value,
                      )
                    }
                  />
                </div>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => handleRemoveCategory(categoryIndex)}
                  >
                    Remove category
                  </Button>
                )}
              </div>

              <div className="mt-5 space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="grid gap-4 rounded-md bg-surface-secondary p-3 sm:grid-cols-2"
                  >
                    <div className="space-y-2">
                      <Label
                        htmlFor={`skill-name-${categoryIndex}-${skillIndex}`}
                      >
                        Skill name
                      </Label>
                      <Input
                        id={`skill-name-${categoryIndex}-${skillIndex}`}
                        value={skill.name}
                        placeholder="e.g. Java"
                        maxLength={100}
                        disabled={readOnly}
                        onChange={(event) =>
                          handleSkillChange(categoryIndex, skillIndex, {
                            ...skill,
                            name: event.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor={`skill-proficiency-${categoryIndex}-${skillIndex}`}
                      >
                        Proficiency level
                      </Label>
                      <select
                        id={`skill-proficiency-${categoryIndex}-${skillIndex}`}
                        value={skill.proficiencyLevel ?? ""}
                        disabled={readOnly}
                        className="w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60"
                        onChange={(event) =>
                          handleSkillChange(categoryIndex, skillIndex, {
                            ...skill,
                            proficiencyLevel:
                              (event.target.value as ProficiencyLevel) || null,
                          })
                        }
                      >
                        <option value="">Not specified</option>
                        {PROFICIENCY_LEVELS.map((level) => (
                          <option key={level.value} value={level.value}>
                            {level.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor={`skill-experience-${categoryIndex}-${skillIndex}`}
                      >
                        Years of experience
                      </Label>
                      <Input
                        id={`skill-experience-${categoryIndex}-${skillIndex}`}
                        type="number"
                        min="0"
                        max="80"
                        step="0.5"
                        value={skill.yearsOfExperience ?? ""}
                        placeholder="e.g. 2"
                        disabled={readOnly}
                        onChange={(event) => {
                          const value = event.target.value;
                          const yearsOfExperience =
                            value === "" ? null : Number(value);

                          handleSkillChange(categoryIndex, skillIndex, {
                            ...skill,
                            yearsOfExperience,
                          });
                        }}
                      />
                    </div>

                    {!readOnly && (
                      <div className="flex items-end justify-end">
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() =>
                            handleRemoveSkill(categoryIndex, skillIndex)
                          }
                        >
                          Remove skill
                        </Button>
                      </div>
                    )}
                  </div>
                ))}

                {!readOnly && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => handleAddSkill(categoryIndex)}
                  >
                    Add skill
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
