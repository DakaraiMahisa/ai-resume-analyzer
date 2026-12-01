import { Button, Card, Input, Label, Textarea } from "@/components/ui";
import type { Education } from "@/modules/candidate-resume/types/candidate-resume.types";

type EducationFormProps = {
  education: Education[];
  readOnly?: boolean;
  onChange: (education: Education[]) => void;
};

function createEmptyEducation(): Education {
  return {
    institution: "",
    degree: null,
    fieldOfStudy: null,
    location: null,
    startDate: null,
    endDate: null,
    currentlyStudying: false,
    grade: null,
    description: null,
  };
}

export function EducationForm({
  education,
  readOnly = false,
  onChange,
}: EducationFormProps) {
  const updateEducation = (index: number, updates: Partial<Education>) => {
    onChange(
      education.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...updates } : item,
      ),
    );
  };

  const addEducation = () => {
    onChange([...education, createEmptyEducation()]);
  };

  const removeEducation = (index: number) => {
    onChange(education.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Education</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Add your academic qualifications, institutions, and achievements.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addEducation}>
            Add education
          </Button>
        )}
      </div>

      {education.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">
            No education details added yet.
          </p>

          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addEducation}
            >
              Add your first education
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Education {index + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeEducation(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Institution</Label>
                  <Input
                    value={item.institution}
                    onChange={(event) =>
                      updateEducation(index, {
                        institution: event.target.value,
                      })
                    }
                    placeholder="e.g. KPR Institute of Engineering and Technology"
                    maxLength={200}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input
                    value={item.degree ?? ""}
                    onChange={(event) =>
                      updateEducation(index, {
                        degree: event.target.value || null,
                      })
                    }
                    placeholder="e.g. Bachelor of Engineering"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Field of study</Label>
                  <Input
                    value={item.fieldOfStudy ?? ""}
                    onChange={(event) =>
                      updateEducation(index, {
                        fieldOfStudy: event.target.value || null,
                      })
                    }
                    placeholder="e.g. Electronics and Communication Engineering"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={item.location ?? ""}
                    onChange={(event) =>
                      updateEducation(index, {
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
                      updateEducation(index, {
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
                      updateEducation(index, {
                        endDate: event.target.value || null,
                      })
                    }
                    disabled={readOnly || item.currentlyStudying}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Grade / GPA</Label>
                  <Input
                    value={item.grade ?? ""}
                    onChange={(event) =>
                      updateEducation(index, {
                        grade: event.target.value || null,
                      })
                    }
                    placeholder="e.g. 8.2 CGPA or First Class"
                    maxLength={50}
                    disabled={readOnly}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={item.currentlyStudying}
                  onChange={(event) => {
                    const currentlyStudying = event.target.checked;

                    updateEducation(index, {
                      currentlyStudying,
                      ...(currentlyStudying ? { endDate: null } : {}),
                    });
                  }}
                  disabled={readOnly}
                  className="h-4 w-4 rounded border-border accent-brand"
                />
                I am currently studying here
              </label>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={item.description ?? ""}
                  onChange={(event) =>
                    updateEducation(index, {
                      description: event.target.value || null,
                    })
                  }
                  placeholder="Describe relevant coursework, academic activities, or accomplishments..."
                  maxLength={2000}
                  rows={4}
                  disabled={readOnly}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
