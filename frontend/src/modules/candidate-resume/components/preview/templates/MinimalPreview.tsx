import type { ResumeContent } from "@/modules/candidate-resume/types/candidate-resume.types";
import { getVisibleSections } from "@/modules/candidate-resume/utils/resume-preview.utils";
import { ResumePreviewHeader } from "../ResumePreviewHeader";

interface MinimalPreviewProps {
  content: ResumeContent;
}

function formatDateRange(
  startDate?: string | null,
  endDate?: string | null,
  isCurrent?: boolean,
): string {
  const start = startDate?.trim() || "";
  const end = isCurrent ? "Present" : endDate?.trim() || "";

  if (start && end) {
    return `${start} – ${end}`;
  }
  if (start) {
    return start;
  }
  if (end) {
    return end;
  }
  return "";
}

function formatShortLink(url: string): string {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    const parts = parsed.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || parsed.hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");
  }
}

export function MinimalPreview({ content }: MinimalPreviewProps) {
  const visibleSections = getVisibleSections(content.sectionConfiguration);

  const renderSectionHeading = (title: string) => (
    <h2 className="mb-2.5 border-b border-[#e5e7eb] pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111827]">
      {title}
    </h2>
  );

  const renderEntryHeader = (title: string, dateText: string) => (
    <div className="mb-0.5 flex items-baseline justify-between gap-3">
      <h3 className="text-[12.5px] font-bold leading-snug text-[#111827]">
        {title}
      </h3>
      {dateText && (
        <span className="shrink-0 whitespace-nowrap text-[10.5px] text-[#6b7280]">
          {dateText}
        </span>
      )}
    </div>
  );

  const renderProfessionalSummary = () => {
    if (!content.professionalSummary?.trim()) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Summary")}
        <p className="whitespace-pre-line text-[12px] leading-[1.48] text-[#1f2937]">
          {content.professionalSummary}
        </p>
      </section>
    );
  };

  const renderExperience = () => {
    const experiences = (content.experience ?? []).filter(
      (item) => item.companyName.trim() || item.jobTitle.trim(),
    );

    if (experiences.length === 0) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Experience")}

        <div className="space-y-3">
          {experiences.map((experience, index) => {
            const achievements = (experience.achievements ?? []).filter(
              (item) => item.trim(),
            );
            const dateRange = formatDateRange(
              experience.startDate,
              experience.endDate,
              experience.currentlyWorking,
            );
            const subheadingParts = [
              experience.companyName?.trim(),
              experience.location?.trim(),
              experience.employmentType?.trim(),
            ].filter(Boolean);

            return (
              <div key={`${experience.companyName}-${index}`}>
                {renderEntryHeader(experience.jobTitle, dateRange)}

                {subheadingParts.length > 0 && (
                  <p className="mb-1 text-[11.5px] text-[#4b5563]">
                    <strong className="font-semibold text-[#374151]">
                      {subheadingParts[0]}
                    </strong>
                    {subheadingParts.slice(1).map((part, partIndex) => (
                      <span key={partIndex}> · {part}</span>
                    ))}
                  </p>
                )}

                {experience.description?.trim() && (
                  <p className="mb-1 whitespace-pre-line text-[12px] leading-[1.48] text-[#1f2937]">
                    {experience.description}
                  </p>
                )}

                {achievements.length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.75 pl-4 text-[12px] leading-[1.48] text-[#1f2937]">
                    {achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderSkills = () => {
    const categories = content.skills?.filter(
      (category) =>
        category.categoryName.trim() &&
        category.skills.some((skill) => skill.name.trim()),
    );

    if (!categories?.length) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Skills")}

        <div className="space-y-1">
          {categories.map((category, index) => {
            const items = category.skills
              .filter((skill) => skill.name.trim())
              .map((skill) => {
                const yrs =
                  skill.yearsOfExperience != null
                    ? ` (${skill.yearsOfExperience}y)`
                    : "";
                return `${skill.name.trim()}${yrs}`;
              });

            return (
              <p
                key={`${category.categoryName}-${index}`}
                className="text-[11.5px] leading-[1.45]"
              >
                <span className="mr-1 font-bold text-[#111827]">
                  {category.categoryName.trim()}:
                </span>
                <span className="text-[#374151]">{items.join(" • ")}</span>
              </p>
            );
          })}
        </div>
      </section>
    );
  };

  const renderProjects = () => {
    const projects = (content.projects ?? []).filter((item) =>
      item.name.trim(),
    );

    if (projects.length === 0) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Selected Projects")}

        <div className="space-y-3">
          {projects.map((project, index) => {
            const technologies = (project.technologies ?? []).filter((item) =>
              item.trim(),
            );
            const achievements = (project.achievements ?? []).filter((item) =>
              item.trim(),
            );
            const dateRange = formatDateRange(
              project.startDate,
              project.endDate,
              project.currentlyWorking,
            );
            const hasRole = Boolean(project.role?.trim());
            const hasUrl = Boolean(project.projectUrl?.trim());
            const href = project.projectUrl?.trim()
              ? project.projectUrl.trim().startsWith("http")
                ? project.projectUrl.trim()
                : `https://${project.projectUrl.trim()}`
              : undefined;

            return (
              <div key={`${project.name}-${index}`}>
                {renderEntryHeader(project.name, dateRange)}

                {(hasRole || hasUrl) && (
                  <p className="mb-1 text-[11.5px] text-[#4b5563]">
                    {hasRole && <span>{project.role?.trim()}</span>}
                    {hasRole && hasUrl && <span> · </span>}
                    {hasUrl && href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-[#9ca3af] text-[#111827]"
                      >
                        {formatShortLink(project.projectUrl!.trim())}
                      </a>
                    )}
                  </p>
                )}

                {project.description?.trim() && (
                  <p className="mb-1 whitespace-pre-line text-[12px] leading-[1.48] text-[#1f2937]">
                    {project.description}
                  </p>
                )}

                {achievements.length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.75 pl-4 text-[12px] leading-[1.48] text-[#1f2937]">
                    {achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex}>{achievement}</li>
                    ))}
                  </ul>
                )}

                {technologies.length > 0 && (
                  <p className="mt-1 text-[10.5px] text-[#4b5563]">
                    <strong className="font-semibold text-[#374151]">
                      Stack:{" "}
                    </strong>
                    <span>{technologies.join(" • ")}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderEducation = () => {
    const educationEntries = (content.education ?? []).filter(
      (item) => item.institution.trim() || item.degree?.trim(),
    );

    if (educationEntries.length === 0) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Education")}

        <div className="space-y-3">
          {educationEntries.map((education, index) => {
            const dateRange = formatDateRange(
              education.startDate,
              education.endDate,
              education.currentlyStudying,
            );
            const metaParts = [
              education.fieldOfStudy?.trim(),
              education.location?.trim(),
              education.grade?.trim() ? `Grade: ${education.grade.trim()}` : "",
            ].filter(Boolean);

            return (
              <div key={`${education.institution}-${index}`}>
                {renderEntryHeader(
                  education.degree?.trim() || "Degree",
                  dateRange,
                )}

                <p className="mb-1 text-[11.5px] text-[#4b5563]">
                  <strong className="font-semibold text-[#374151]">
                    {education.institution.trim()}
                  </strong>
                  {metaParts.map((part, partIndex) => (
                    <span key={partIndex}> · {part}</span>
                  ))}
                </p>

                {education.description?.trim() && (
                  <p className="whitespace-pre-line text-[12px] leading-[1.48] text-[#1f2937]">
                    {education.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderCertifications = () => {
    const certifications = (content.certifications ?? []).filter((item) =>
      item.name.trim(),
    );

    if (certifications.length === 0) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Certifications")}

        <div className="space-y-2.5">
          {certifications.map((certification, index) => {
            const dateText = certification.issueDate
              ? !certification.doesNotExpire && certification.expirationDate
                ? `${certification.issueDate} – ${certification.expirationDate}`
                : certification.issueDate
              : "";
            const hasUrl = Boolean(certification.credentialUrl?.trim());
            const href = certification.credentialUrl?.trim()
              ? certification.credentialUrl.trim().startsWith("http")
                ? certification.credentialUrl.trim()
                : `https://${certification.credentialUrl.trim()}`
              : undefined;

            return (
              <div key={`${certification.name}-${index}`}>
                {renderEntryHeader(certification.name, dateText)}

                <p className="text-[11.5px] text-[#4b5563]">
                  {certification.issuingOrganization?.trim() && (
                    <span>{certification.issuingOrganization.trim()}</span>
                  )}
                  {certification.credentialId?.trim() && (
                    <span>
                      {certification.issuingOrganization?.trim() ? " · " : ""}
                      ID: {certification.credentialId.trim()}
                    </span>
                  )}
                  {hasUrl && href && (
                    <span>
                      {(certification.issuingOrganization?.trim() ||
                        certification.credentialId?.trim()) &&
                        " · "}
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-[#9ca3af] text-[#111827]"
                      >
                        Credential
                      </a>
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderLanguages = () => {
    const languages = (content.languages ?? []).filter((item) =>
      item.language.trim(),
    );

    if (languages.length === 0) {
      return null;
    }

    const rows: (typeof languages)[] = [];
    for (let i = 0; i < languages.length; i += 2) {
      rows.push(languages.slice(i, i + 2));
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Languages")}

        <div className="space-y-2">
          {rows.map((pair, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-2 gap-x-4">
              {pair.map((language, langIndex) => {
                const levels = [
                  language.speakingLevel &&
                    `Speaking: ${language.speakingLevel}`,
                  language.listeningLevel &&
                    `Listening: ${language.listeningLevel}`,
                  language.readingLevel && `Reading: ${language.readingLevel}`,
                  language.writingLevel && `Writing: ${language.writingLevel}`,
                ].filter(Boolean);

                return (
                  <div key={`${language.language}-${langIndex}`}>
                    <h3 className="text-[12px] font-bold text-[#111827]">
                      {language.language}
                    </h3>
                    {language.nativeLanguage && (
                      <p className="text-[10.5px] font-semibold text-[#4b5563]">
                        Native
                      </p>
                    )}
                    {levels.map((line, lineIndex) => (
                      <p
                        key={lineIndex}
                        className="text-[10.5px] leading-[1.4] text-[#4b5563]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderAchievements = () => {
    const achievements = (content.achievements ?? []).filter((item) =>
      item.title.trim(),
    );

    if (achievements.length === 0) {
      return null;
    }

    return (
      <section className="mb-4.5">
        {renderSectionHeading("Achievements")}

        <div className="space-y-2.5">
          {achievements.map((achievement, index) => {
            const hasUrl = Boolean(achievement.credentialUrl?.trim());
            const href = achievement.credentialUrl?.trim()
              ? achievement.credentialUrl.trim().startsWith("http")
                ? achievement.credentialUrl.trim()
                : `https://${achievement.credentialUrl.trim()}`
              : undefined;

            return (
              <div key={`${achievement.title}-${index}`}>
                {renderEntryHeader(
                  achievement.title,
                  achievement.date?.trim() || "",
                )}

                {(achievement.issuingOrganization?.trim() ||
                  achievement.achievementType?.trim() ||
                  hasUrl) && (
                  <p className="mb-1 text-[11.5px] text-[#4b5563]">
                    {achievement.issuingOrganization?.trim() && (
                      <strong className="font-semibold text-[#374151]">
                        {achievement.issuingOrganization.trim()}
                      </strong>
                    )}
                    {achievement.achievementType?.trim() && (
                      <span>
                        {achievement.issuingOrganization?.trim() ? " · " : ""}
                        {achievement.achievementType.trim()}
                      </span>
                    )}
                    {hasUrl && href && (
                      <span>
                        {(achievement.issuingOrganization?.trim() ||
                          achievement.achievementType?.trim()) &&
                          " · "}
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b border-[#9ca3af] text-[#111827]"
                        >
                          Credential
                        </a>
                      </span>
                    )}
                  </p>
                )}

                {achievement.description?.trim() && (
                  <p className="whitespace-pre-line text-[12px] leading-[1.48] text-[#1f2937]">
                    {achievement.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderCustomSections = () => {
    const customSections = (content.customSections ?? []).filter(
      (section) =>
        section.title.trim() &&
        section.entries.some(
          (entry) =>
            entry.heading.trim() ||
            entry.subheading?.trim() ||
            entry.description?.trim() ||
            entry.bulletPoints?.some((point) => point.trim()),
        ),
    );

    if (customSections.length === 0) {
      return null;
    }

    return (
      <>
        {customSections.map((section, sectionIndex) => (
          <section key={`${section.title}-${sectionIndex}`} className="mb-4.5">
            {renderSectionHeading(section.title)}

            <div className="space-y-2.5">
              {section.entries.map((entry, entryIndex) => {
                const bulletPoints = (entry.bulletPoints ?? []).filter(
                  (point) => point.trim(),
                );

                if (
                  !entry.heading.trim() &&
                  !entry.subheading?.trim() &&
                  !entry.description?.trim() &&
                  bulletPoints.length === 0
                ) {
                  return null;
                }

                return (
                  <div key={entryIndex}>
                    {entry.heading.trim() && (
                      <h3 className="text-[12.5px] font-bold text-[#111827]">
                        {entry.heading}
                      </h3>
                    )}

                    {entry.subheading?.trim() && (
                      <p className="mb-1 text-[11.5px] text-[#4b5563]">
                        {entry.subheading}
                      </p>
                    )}

                    {entry.description?.trim() && (
                      <p className="mb-1 whitespace-pre-line text-[12px] leading-[1.48] text-[#1f2937]">
                        {entry.description}
                      </p>
                    )}

                    {bulletPoints.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.75 pl-4 text-[12px] leading-[1.48] text-[#1f2937]">
                        {bulletPoints.map((point, pointIndex) => (
                          <li key={pointIndex}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </>
    );
  };

  return (
    <div className="mx-auto aspect-210/297 w-full max-w-148.75 overflow-y-auto bg-white px-13 py-10.5 font-sans text-[12px] leading-[1.48] text-[#1f2937] shadow-md">
      <ResumePreviewHeader content={content} variant="minimal" />

      <div>
        {visibleSections.map((section) => {
          switch (section.section) {
            case "PROFESSIONAL_SUMMARY":
              return renderProfessionalSummary();

            case "EXPERIENCE":
              return renderExperience();

            case "PROJECTS":
              return renderProjects();

            case "EDUCATION":
              return renderEducation();

            case "SKILLS":
              return renderSkills();

            case "CERTIFICATIONS":
              return renderCertifications();

            case "LANGUAGES":
              return renderLanguages();

            case "ACHIEVEMENTS":
              return renderAchievements();

            case "CUSTOM_SECTIONS":
              return renderCustomSections();

            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}
