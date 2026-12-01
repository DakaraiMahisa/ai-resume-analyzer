import { Button, Card, Input, Label } from "@/components/ui";
import type { Certification } from "@/modules/candidate-resume/types/candidate-resume.types";

type CertificationsFormProps = {
  certifications: Certification[];
  readOnly?: boolean;
  onChange: (certifications: Certification[]) => void;
};

function createEmptyCertification(): Certification {
  return {
    name: "",
    issuingOrganization: null,
    issueDate: null,
    expirationDate: null,
    credentialId: null,
    credentialUrl: null,
    doesNotExpire: false,
  };
}

export function CertificationsForm({
  certifications,
  readOnly = false,
  onChange,
}: CertificationsFormProps) {
  const updateCertification = (
    index: number,
    updates: Partial<Certification>,
  ) => {
    onChange(
      certifications.map((certification, certificationIndex) =>
        certificationIndex === index
          ? { ...certification, ...updates }
          : certification,
      ),
    );
  };

  const addCertification = () => {
    onChange([...certifications, createEmptyCertification()]);
  };

  const removeCertification = (index: number) => {
    onChange(
      certifications.filter(
        (_, certificationIndex) => certificationIndex !== index,
      ),
    );
  };

  return (
    <Card className="space-y-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Certifications
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Showcase your professional certifications, credentials, and
            qualifications.
          </p>
        </div>

        {!readOnly && (
          <Button type="button" size="sm" onClick={addCertification}>
            Add certification
          </Button>
        )}
      </div>

      {certifications.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-text-secondary">
            No certifications added yet.
          </p>

          {!readOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={addCertification}
            >
              Add your first certification
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {certifications.map((certification, index) => (
            <div
              key={index}
              className="space-y-5 rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-text-primary">
                  Certification {index + 1}
                </h3>

                {!readOnly && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => removeCertification(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Certification name</Label>
                  <Input
                    value={certification.name}
                    onChange={(event) =>
                      updateCertification(index, {
                        name: event.target.value,
                      })
                    }
                    placeholder="e.g. AWS Certified Solutions Architect"
                    maxLength={200}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Issuing organisation</Label>
                  <Input
                    value={certification.issuingOrganization ?? ""}
                    onChange={(event) =>
                      updateCertification(index, {
                        issuingOrganization: event.target.value || null,
                      })
                    }
                    placeholder="e.g. Amazon Web Services"
                    maxLength={200}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Issue date</Label>
                  <Input
                    type="date"
                    value={certification.issueDate ?? ""}
                    onChange={(event) =>
                      updateCertification(index, {
                        issueDate: event.target.value || null,
                      })
                    }
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Expiration date</Label>
                  <Input
                    type="date"
                    value={certification.expirationDate ?? ""}
                    onChange={(event) =>
                      updateCertification(index, {
                        expirationDate: event.target.value || null,
                      })
                    }
                    disabled={readOnly || certification.doesNotExpire}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Credential ID</Label>
                  <Input
                    value={certification.credentialId ?? ""}
                    onChange={(event) =>
                      updateCertification(index, {
                        credentialId: event.target.value || null,
                      })
                    }
                    placeholder="e.g. ABC123XYZ"
                    maxLength={150}
                    disabled={readOnly}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Credential URL</Label>
                  <Input
                    type="url"
                    value={certification.credentialUrl ?? ""}
                    onChange={(event) =>
                      updateCertification(index, {
                        credentialUrl: event.target.value || null,
                      })
                    }
                    placeholder="https://example.com/verify"
                    maxLength={500}
                    disabled={readOnly}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={certification.doesNotExpire}
                  onChange={(event) => {
                    const doesNotExpire = event.target.checked;

                    updateCertification(index, {
                      doesNotExpire,
                      ...(doesNotExpire ? { expirationDate: null } : {}),
                    });
                  }}
                  disabled={readOnly}
                  className="h-4 w-4 rounded border-border accent-brand"
                />
                This certification does not expire
              </label>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
