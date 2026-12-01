import { Card, Button } from "@/components/ui";

import type {
  ResumeSection,
  SectionConfiguration,
} from "../../types/candidate-resume.types";

type SectionConfigurationFormProps = {
  sectionConfiguration: SectionConfiguration[];
  readOnly?: boolean;
  onChange: (sectionConfiguration: SectionConfiguration[]) => void;
};

const SECTION_LABELS: Record<ResumeSection, string> = {
  PERSONAL_INFORMATION: "Personal Information",
  PROFESSIONAL_SUMMARY: "Professional Summary",
  SKILLS: "Skills",
  EXPERIENCE: "Work Experience",
  PROJECTS: "Projects",
  EDUCATION: "Education",
  CERTIFICATIONS: "Certifications",
  LANGUAGES: "Languages",
  ACHIEVEMENTS: "Achievements",
  CUSTOM_SECTIONS: "Custom Sections",
};

export function SectionConfigurationForm({
  sectionConfiguration,
  readOnly = false,
  onChange,
}: SectionConfigurationFormProps) {
  const sortedSections = [...sectionConfiguration].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );

  const handleVisibilityChange = (section: ResumeSection, visible: boolean) => {
    onChange(
      sectionConfiguration.map((item) =>
        item.section === section ? { ...item, visible } : item,
      ),
    );
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= sortedSections.length) {
      return;
    }

    const reorderedSections = [...sortedSections];

    [reorderedSections[index], reorderedSections[targetIndex]] = [
      reorderedSections[targetIndex],
      reorderedSections[index],
    ];

    onChange(
      reorderedSections.map((item, displayOrder) => ({
        ...item,
        displayOrder,
      })),
    );
  };

  return (
    <Card className="space-y-4 p-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Resume Section Configuration
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Choose which sections appear on your resume and arrange their order.
        </p>
      </div>

      <div className="space-y-3">
        {sortedSections.map((item, index) => (
          <div
            key={item.section}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700"
          >
            <label className="flex min-w-0 items-center gap-3">
              <input
                type="checkbox"
                checked={item.visible}
                disabled={readOnly}
                onChange={(event) =>
                  handleVisibilityChange(item.section, event.target.checked)
                }
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 disabled:cursor-not-allowed"
              />

              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                {SECTION_LABELS[item.section]}
              </span>
            </label>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={readOnly || index === 0}
                onClick={() => handleMove(index, -1)}
              >
                Up
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={readOnly || index === sortedSections.length - 1}
                onClick={() => handleMove(index, 1)}
              >
                Down
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
