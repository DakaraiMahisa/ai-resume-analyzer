import { Button, Card, Input, Label } from "@/components/ui";
import type { Language } from "@/modules/candidate-resume/types/candidate-resume.types";
import type { LanguageProficiency } from "@/modules/career/types/language.types";

type LanguagesFormProps = {
  languages: Language[];
  readOnly?: boolean;
  onChange: (languages: Language[]) => void;
};

const proficiencyLevels: LanguageProficiency[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

function createEmptyLanguage(): Language {
  return {
    language: "",
    speakingLevel: null,
    listeningLevel: null,
    readingLevel: null,
    writingLevel: null,
    nativeLanguage: false,
  };
}

export function LanguagesForm({
  languages,
  readOnly = false,
  onChange,
}: LanguagesFormProps) {
  const updateLanguage = (index: number, updates: Partial<Language>) => {
    onChange(
      languages.map((language, languageIndex) =>
        languageIndex === index ? { ...language, ...updates } : language,
      ),
    );
  };

  const addLanguage = () => {
    onChange([...languages, createEmptyLanguage()]);
  };

  const removeLanguage = (index: number) => {
    onChange(languages.filter((_, languageIndex) => languageIndex !== index));
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Languages</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Highlight the languages you can communicate in and your proficiency
            across different skills.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addLanguage}>
            Add language
          </Button>
        )}
      </div>

      {languages.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">No languages added yet.</p>

          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addLanguage}
            >
              Add your first language
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {languages.map((language, index) => (
            <div
              key={index}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Language {index + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeLanguage(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <Label>Language</Label>
                <Input
                  value={language.language}
                  onChange={(event) =>
                    updateLanguage(index, {
                      language: event.target.value,
                    })
                  }
                  placeholder="e.g. English"
                  maxLength={100}
                  disabled={readOnly}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ["Speaking", "speakingLevel"],
                    ["Listening", "listeningLevel"],
                    ["Reading", "readingLevel"],
                    ["Writing", "writingLevel"],
                  ] as const
                ).map(([label, field]) => (
                  <div key={field} className="space-y-2">
                    <Label>{label} proficiency</Label>
                    <select
                      value={language[field] ?? ""}
                      onChange={(event) =>
                        updateLanguage(index, {
                          [field]: event.target.value
                            ? (event.target.value as LanguageProficiency)
                            : null,
                        })
                      }
                      disabled={readOnly}
                      className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">Not specified</option>
                      {proficiencyLevels.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <label className="flex items-center gap-2 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={language.nativeLanguage}
                  onChange={(event) =>
                    updateLanguage(index, {
                      nativeLanguage: event.target.checked,
                    })
                  }
                  disabled={readOnly}
                  className="h-4 w-4 rounded border-border accent-brand"
                />
                This is my native language
              </label>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
