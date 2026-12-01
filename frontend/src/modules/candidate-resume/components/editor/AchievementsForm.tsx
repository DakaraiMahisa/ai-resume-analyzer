import { Button, Card, Input, Label, Textarea } from "@/components/ui";
import type { Achievement } from "@/modules/candidate-resume/types/candidate-resume.types";

type AchievementType = NonNullable<Achievement["achievementType"]>;

type AchievementsFormProps = {
  achievements: Achievement[];
  readOnly?: boolean;
  onChange: (achievements: Achievement[]) => void;
};

const achievementTypes: AchievementType[] = [
  "AWARD",
  "HONOR",
  "COMPETITION",
  "SCHOLARSHIP",
  "RECOGNITION",
  "OTHER",
];

function createEmptyAchievement(): Achievement {
  return {
    title: "",
    description: null,
    issuingOrganization: null,
    achievementType: null,
    date: null,
    credentialUrl: null,
  };
}

export function AchievementsForm({
  achievements,
  readOnly = false,
  onChange,
}: AchievementsFormProps) {
  const updateAchievement = (index: number, updates: Partial<Achievement>) => {
    onChange(
      achievements.map((achievement, achievementIndex) =>
        achievementIndex === index
          ? { ...achievement, ...updates }
          : achievement,
      ),
    );
  };

  const addAchievement = () => {
    onChange([...achievements, createEmptyAchievement()]);
  };

  const removeAchievement = (index: number) => {
    onChange(
      achievements.filter((_, achievementIndex) => achievementIndex !== index),
    );
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Achievements
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Highlight awards, scholarships, honours, competitions, and other
            notable accomplishments.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addAchievement}>
            Add achievement
          </Button>
        )}
      </div>

      {achievements.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">
            No achievements added yet.
          </p>

          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addAchievement}
            >
              Add your first achievement
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Achievement {index + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeAchievement(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Achievement title</Label>
                  <Input
                    value={achievement.title}
                    onChange={(event) =>
                      updateAchievement(index, {
                        title: event.target.value,
                      })
                    }
                    placeholder="e.g. National Scholarship Award"
                    maxLength={200}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Achievement type</Label>
                  <select
                    value={achievement.achievementType ?? ""}
                    onChange={(event) =>
                      updateAchievement(index, {
                        achievementType: event.target.value
                          ? (event.target.value as AchievementType)
                          : null,
                      })
                    }
                    disabled={readOnly}
                    className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="">Select a type</option>
                    {achievementTypes.map((type) => (
                      <option key={type} value={type}>
                        {type.replaceAll("_", " ")}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Issuing organisation</Label>
                  <Input
                    value={achievement.issuingOrganization ?? ""}
                    onChange={(event) =>
                      updateAchievement(index, {
                        issuingOrganization: event.target.value || null,
                      })
                    }
                    placeholder="e.g. Government of India"
                    maxLength={200}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={achievement.date ?? ""}
                    onChange={(event) =>
                      updateAchievement(index, {
                        date: event.target.value || null,
                      })
                    }
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Credential URL</Label>
                  <Input
                    type="url"
                    value={achievement.credentialUrl ?? ""}
                    onChange={(event) =>
                      updateAchievement(index, {
                        credentialUrl: event.target.value || null,
                      })
                    }
                    placeholder="https://example.com/verify"
                    maxLength={500}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={achievement.description ?? ""}
                    onChange={(event) =>
                      updateAchievement(index, {
                        description: event.target.value || null,
                      })
                    }
                    placeholder="Describe this achievement and why it is significant."
                    maxLength={2000}
                    rows={3}
                    disabled={readOnly}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
