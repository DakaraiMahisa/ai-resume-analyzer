import { Card, Input, Label } from "@/components/ui";

import type {
  PersonalInfo,
  PersonalInfoConfiguration,
} from "@/modules/candidate-resume/types/candidate-resume.types";

interface PersonalInformationFormProps {
  personalInfo: PersonalInfo;
  configuration: PersonalInfoConfiguration;
  readOnly?: boolean;
  onChange: (
    personalInfo: PersonalInfo,
    configuration: PersonalInfoConfiguration,
  ) => void;
}

export function PersonalInformationForm({
  personalInfo,
  configuration,
  readOnly = false,
  onChange,
}: PersonalInformationFormProps) {
  const handleFieldChange = (field: keyof PersonalInfo, value: string) => {
    onChange(
      {
        ...personalInfo,
        [field]: value || null,
      },
      configuration,
    );
  };

  const handleVisibilityChange = (
    field: keyof PersonalInfoConfiguration,
    checked: boolean,
  ) => {
    onChange(personalInfo, {
      ...configuration,
      [field]: checked,
    });
  };

  const fields: {
    name: keyof PersonalInfo;
    label: string;
    placeholder: string;
    visibilityField?: keyof PersonalInfoConfiguration;
    type?: string;
  }[] = [
    {
      name: "fullName",
      label: "Full name",
      placeholder: "Your full name",
    },
    {
      name: "professionalTitle",
      label: "Professional title",
      placeholder: "e.g. Java Backend Developer",
      visibilityField: "showProfessionalTitle",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "you@example.com",
      visibilityField: "showEmail",
      type: "email",
    },
    {
      name: "phone",
      label: "Phone",
      placeholder: "Your phone number",
      visibilityField: "showPhone",
      type: "tel",
    },
    {
      name: "location",
      label: "Location",
      placeholder: "City, Country",
      visibilityField: "showLocation",
    },
    {
      name: "linkedin",
      label: "LinkedIn URL",
      placeholder: "https://linkedin.com/in/...",
      visibilityField: "showLinkedin",
    },
    {
      name: "github",
      label: "GitHub URL",
      placeholder: "https://github.com/...",
      visibilityField: "showGithub",
    },
    {
      name: "portfolioUrl",
      label: "Portfolio URL",
      placeholder: "https://yourportfolio.com",
      visibilityField: "showPortfolioUrl",
    },
  ];

  return (
    <Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-text-primary">
            Personal information
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Add your contact details and professional identity.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={`personal-info-${field.name}`}>{field.label}</Label>

            <Input
              id={`personal-info-${field.name}`}
              type={field.type ?? "text"}
              value={personalInfo[field.name] ?? ""}
              placeholder={field.placeholder}
              disabled={readOnly}
              onChange={(event) =>
                handleFieldChange(field.name, event.target.value)
              }
            />
            {field.visibilityField && (
              <label className="flex items-center gap-2 text-xs text-text-secondary">
                <input
                  type="checkbox"
                  checked={configuration[field.visibilityField]}
                  disabled={readOnly}
                  onChange={(event) =>
                    handleVisibilityChange(
                      field.visibilityField!,
                      event.target.checked,
                    )
                  }
                />
                Show on resume
              </label>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
