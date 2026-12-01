import { useState } from "react";
import { Button, Card, Input, Label, Textarea } from "@/components/ui";
import type {
  CustomSection,
  CustomSectionEntry,
} from "@/modules/candidate-resume/types/candidate-resume.types";

type CustomSectionsFormProps = {
  customSections: CustomSection[];
  readOnly?: boolean;
  onChange: (customSections: CustomSection[]) => void;
};

function createEmptyEntry(): CustomSectionEntry {
  return {
    heading: "",
    subheading: null,
    description: null,
    bulletPoints: [],
  };
}

function createEmptySection(): CustomSection {
  return {
    title: "",
    entries: [],
  };
}

export function CustomSectionsForm({
  customSections,
  readOnly = false,
  onChange,
}: CustomSectionsFormProps) {
  const [bulletPointInputs, setBulletPointInputs] = useState<
    Record<string, string>
  >({});

  const updateSection = (
    sectionIndex: number,
    updates: Partial<CustomSection>,
  ) => {
    onChange(
      customSections.map((section, index) =>
        index === sectionIndex ? { ...section, ...updates } : section,
      ),
    );
  };

  const updateEntry = (
    sectionIndex: number,
    entryIndex: number,
    updates: Partial<CustomSectionEntry>,
  ) => {
    onChange(
      customSections.map((section, currentSectionIndex) =>
        currentSectionIndex === sectionIndex
          ? {
              ...section,
              entries: section.entries.map((entry, currentEntryIndex) =>
                currentEntryIndex === entryIndex
                  ? { ...entry, ...updates }
                  : entry,
              ),
            }
          : section,
      ),
    );
  };

  const addSection = () => {
    onChange([...customSections, createEmptySection()]);
  };

  const removeSection = (sectionIndex: number) => {
    onChange(customSections.filter((_, index) => index !== sectionIndex));
  };

  const addEntry = (sectionIndex: number) => {
    updateSection(sectionIndex, {
      entries: [...customSections[sectionIndex].entries, createEmptyEntry()],
    });
  };

  const removeEntry = (sectionIndex: number, entryIndex: number) => {
    updateSection(sectionIndex, {
      entries: customSections[sectionIndex].entries.filter(
        (_, index) => index !== entryIndex,
      ),
    });
  };

  const addBulletPoint = (sectionIndex: number, entryIndex: number) => {
    const key = `${sectionIndex}-${entryIndex}`;
    const value = bulletPointInputs[key]?.trim();

    if (!value) return;

    const entry = customSections[sectionIndex].entries[entryIndex];

    updateEntry(sectionIndex, entryIndex, {
      bulletPoints: [...(entry.bulletPoints ?? []), value],
    });

    setBulletPointInputs((previous) => ({
      ...previous,
      [key]: "",
    }));
  };

  const removeBulletPoint = (
    sectionIndex: number,
    entryIndex: number,
    bulletIndex: number,
  ) => {
    const entry = customSections[sectionIndex].entries[entryIndex];

    updateEntry(sectionIndex, entryIndex, {
      bulletPoints: (entry.bulletPoints ?? []).filter(
        (_, index) => index !== bulletIndex,
      ),
    });
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Custom Sections
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Add additional information that does not fit into the standard
            resume sections.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addSection}>
            Add custom section
          </Button>
        )}
      </div>

      {customSections.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">
            No custom sections added yet.
          </p>

          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addSection}
            >
              Add your first custom section
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {customSections.map((section, sectionIndex) => (
            <div
              key={sectionIndex}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Custom Section {sectionIndex + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeSection(sectionIndex)}
                  >
                    Remove section
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <Label>Section title</Label>
                <Input
                  value={section.title}
                  onChange={(event) =>
                    updateSection(sectionIndex, {
                      title: event.target.value,
                    })
                  }
                  placeholder="e.g. Volunteer Experience"
                  maxLength={150}
                  disabled={readOnly}
                />
              </div>

              <div className="space-y-4">
                {section.entries.map((entry, entryIndex) => (
                  <div
                    key={entryIndex}
                    className="space-y-4 rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-medium text-text-primary">
                        Entry {entryIndex + 1}
                      </h4>

                      {!readOnly && (
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() => removeEntry(sectionIndex, entryIndex)}
                        >
                          Remove entry
                        </Button>
                      )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Heading</Label>
                        <Input
                          value={entry.heading}
                          onChange={(event) =>
                            updateEntry(sectionIndex, entryIndex, {
                              heading: event.target.value,
                            })
                          }
                          placeholder="e.g. Community Coding Workshop"
                          maxLength={200}
                          disabled={readOnly}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Subheading</Label>
                        <Input
                          value={entry.subheading ?? ""}
                          onChange={(event) =>
                            updateEntry(sectionIndex, entryIndex, {
                              subheading: event.target.value || null,
                            })
                          }
                          placeholder="e.g. Volunteer Instructor"
                          maxLength={200}
                          disabled={readOnly}
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label>Description</Label>
                        <Textarea
                          value={entry.description ?? ""}
                          onChange={(event) =>
                            updateEntry(sectionIndex, entryIndex, {
                              description: event.target.value || null,
                            })
                          }
                          placeholder="Describe this experience or activity."
                          maxLength={3000}
                          rows={3}
                          disabled={readOnly}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Bullet points</Label>

                      {(entry.bulletPoints ?? []).length > 0 && (
                        <ul className="space-y-2">
                          {entry.bulletPoints!.map(
                            (bulletPoint, bulletIndex) => (
                              <li
                                key={bulletIndex}
                                className="flex items-start justify-between gap-3 rounded-md bg-surface-secondary p-3 text-sm text-text-primary"
                              >
                                <span>{bulletPoint}</span>

                                {!readOnly && (
                                  <Button
                                    type="button"
                                    variant="danger"
                                    size="sm"
                                    onClick={() =>
                                      removeBulletPoint(
                                        sectionIndex,
                                        entryIndex,
                                        bulletIndex,
                                      )
                                    }
                                  >
                                    Remove
                                  </Button>
                                )}
                              </li>
                            ),
                          )}
                        </ul>
                      )}

                      {!readOnly && (
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <Input
                            value={
                              bulletPointInputs[
                                `${sectionIndex}-${entryIndex}`
                              ] ?? ""
                            }
                            onChange={(event) =>
                              setBulletPointInputs((previous) => ({
                                ...previous,
                                [`${sectionIndex}-${entryIndex}`]:
                                  event.target.value,
                              }))
                            }
                            placeholder="Add a bullet point"
                            maxLength={500}
                            onKeyDown={(event) => {
                              if (event.key === "Enter") {
                                event.preventDefault();
                                addBulletPoint(sectionIndex, entryIndex);
                              }
                            }}
                          />

                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() =>
                              addBulletPoint(sectionIndex, entryIndex)
                            }
                          >
                            Add bullet
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {!readOnly && (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => addEntry(sectionIndex)}
                >
                  Add entry
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
