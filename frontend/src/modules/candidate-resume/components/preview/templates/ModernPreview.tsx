import type { ResumeContent } from "@/modules/candidate-resume/types/candidate-resume.types";
import { getVisibleSectionsByColumn } from "@/modules/candidate-resume/utils/resume-preview.utils";
import { ResumePreviewHeader } from "../ResumePreviewHeader";

interface ModernPreviewProps {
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

export function ModernPreview({ content }: ModernPreviewProps) {
  const { mainSections, sidebarSections } = getVisibleSectionsByColumn(
    content.sectionConfiguration,
  );

  const renderSectionHeading = (title: string) => (
    <h2 className="mb-2 border-b border-[#cbd5e1] pb-1 text-[13px] font-bold text-[#0f172a]">
      {title}
    </h2>
  );

  const renderEntryHeader = (title: string, dateText: string) => (
    <div className="mb-0.5 flex items-baseline justify-between gap-2">
      <h3 className="text-[12.5px] font-bold leading-snug text-[#0f172a]">
        {title}
      </h3>
      {dateText && (
        <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-[#64748b]">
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
      <section className="mb-4">
        {renderSectionHeading("Professional Summary")}
        <p className="whitespace-pre-line text-[12px] leading-[1.42] text-[#1e293b]">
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
      <section className="mb-4">
        {renderSectionHeading("Experience")}

        <div className="space-y-3">
          {experiences.map((experience, index) => {
            const achievements = (experience.achievements ?? []).filter(
              (achievement) => achievement.trim().length > 0,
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
                  <p className="mb-1 text-[11px] text-[#475569]">
                    <strong className="font-semibold text-[#1e293b]">
                      {subheadingParts[0]}
                    </strong>
                    {subheadingParts.slice(1).map((part, partIndex) => (
                      <span key={partIndex}> · {part}</span>
                    ))}
                  </p>
                )}

                {experience.description?.trim() && (
                  <p className="mb-1 whitespace-pre-line text-[12px] leading-[1.42] text-[#1e293b]">
                    {experience.description}
                  </p>
                )}

                {achievements.length > 0 && (
                  <ul className="mt-1 list-disc space-y-[2.5px] pl-4 text-[12px] leading-[1.42] text-[#1e293b]">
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

  const renderProjects = () => {
    const projects = (content.projects ?? []).filter((project) =>
      project.name.trim(),
    );

    if (projects.length === 0) {
      return null;
    }

    return (
      <section className="mb-4">
        {renderSectionHeading("Projects")}

        <div className="space-y-3">
          {projects.map((project, index) => {
            const technologies = (project.technologies ?? []).filter(
              (technology) => technology.trim().length > 0,
            );
            const achievements = (project.achievements ?? []).filter(
              (achievement) => achievement.trim().length > 0,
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
                  <p className="mb-1 text-[11px] text-[#475569]">
                    {hasRole && <span>{project.role?.trim()}</span>}
                    {hasRole && hasUrl && <span> · </span>}
                    {hasUrl && href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563eb]"
                      >
                        {formatShortLink(project.projectUrl!.trim())}
                      </a>
                    )}
                  </p>
                )}

                {project.description?.trim() && (
                  <p className="mb-1 whitespace-pre-line text-[12px] leading-[1.42] text-[#1e293b]">
                    {project.description}
                  </p>
                )}

                {technologies.length > 0 && (
                  <p className="mb-1 text-[10.5px] text-[#475569]">
                    <strong className="font-semibold text-[#334155]">
                      Tech:{" "}
                    </strong>
                    <span>{technologies.join(" • ")}</span>
                  </p>
                )}

                {achievements.length > 0 && (
                  <ul className="mt-1 list-disc space-y-[2.5px] pl-4 text-[12px] leading-[1.42] text-[#1e293b]">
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

  const renderEducation = () => {
    const educationEntries = (content.education ?? []).filter(
      (item) => item.institution.trim() || item.degree?.trim(),
    );

    if (educationEntries.length === 0) {
      return null;
    }

    return (
      <section className="mb-4">
        {renderSectionHeading("Education")}

        <div className="space-y-3">
          {educationEntries.map((education, index) => {
            const dateRange = formatDateRange(
              education.startDate,
              education.endDate,
              education.currentlyStudying,
            );
            const metaParts = [
              education.location?.trim(),
              education.grade?.trim() ? `Grade: ${education.grade.trim()}` : "",
            ].filter(Boolean);

            return (
              <div key={`${education.institution}-${index}`}>
                {renderEntryHeader(
                  education.degree?.trim() || "Degree",
                  dateRange,
                )}

                <p className="mb-0.5 text-[11px] text-[#475569]">
                  <strong className="font-semibold text-[#1e293b]">
                    {education.institution.trim()}
                  </strong>
                  {education.fieldOfStudy?.trim() && (
                    <span> · {education.fieldOfStudy.trim()}</span>
                  )}
                </p>

                {metaParts.length > 0 && (
                  <p className="mb-1 text-[10px] text-[#64748b]">
                    {metaParts.join(" · ")}
                  </p>
                )}

                {education.description?.trim() && (
                  <p className="whitespace-pre-line text-[12px] leading-[1.42] text-[#1e293b]">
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
          <section key={`${section.title}-${sectionIndex}`} className="mb-4">
            {renderSectionHeading(section.title)}

            <div className="space-y-2.5">
              {section.entries.map((entry, entryIndex) => {
                const bulletPoints = (entry.bulletPoints ?? []).filter(
                  (point) => point.trim().length > 0,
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
                      <h3 className="text-[12.5px] font-bold text-[#0f172a]">
                        {entry.heading}
                      </h3>
                    )}

                    {entry.subheading?.trim() && (
                      <p className="mb-0.5 text-[11px] text-[#475569]">
                        {entry.subheading}
                      </p>
                    )}

                    {entry.description?.trim() && (
                      <p className="mb-0.5 whitespace-pre-line text-[12px] leading-[1.42] text-[#1e293b]">
                        {entry.description}
                      </p>
                    )}

                    {bulletPoints.length > 0 && (
                      <ul className="mt-1 list-disc space-y-[2.5px] pl-4 text-[12px] leading-[1.42] text-[#1e293b]">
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
      <section className="mb-4">
        {renderSectionHeading("Technical Skills")}

        <div className="space-y-1.5">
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
                className="text-[11px] leading-[1.4]"
              >
                <span className="font-bold text-[#0f172a]">
                  {category.categoryName.trim()}:{" "}
                </span>
                <span className="text-[#334155]">{items.join(" • ")}</span>
              </p>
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
      <section className="mb-4">
        {renderSectionHeading("Certifications")}

        <div className="space-y-2.5">
          {certifications.map((certification, index) => {
            const dateRange =
              certification.issueDate &&
              !certification.doesNotExpire &&
              certification.expirationDate
                ? `${certification.issueDate} – ${certification.expirationDate}`
                : certification.issueDate || "";
            const metaLine = [
              certification.issuingOrganization?.trim(),
              dateRange,
            ]
              .filter(Boolean)
              .join(" • ");
            const hasUrl = Boolean(certification.credentialUrl?.trim());
            const href = certification.credentialUrl?.trim()
              ? certification.credentialUrl.trim().startsWith("http")
                ? certification.credentialUrl.trim()
                : `https://${certification.credentialUrl.trim()}`
              : undefined;

            return (
              <div key={`${certification.name}-${index}`}>
                <h3 className="mb-0.5 text-[11.5px] font-bold text-[#0f172a]">
                  {certification.name}
                </h3>

                {metaLine && (
                  <p className="mb-0.5 text-[10.5px] leading-[1.38] text-[#475569]">
                    {metaLine}
                  </p>
                )}

                {(certification.credentialId?.trim() || (hasUrl && href)) && (
                  <p className="text-[10.5px] leading-[1.38] text-[#475569]">
                    {certification.credentialId?.trim() && (
                      <span>
                        <strong className="font-semibold text-[#334155]">
                          ID:
                        </strong>{" "}
                        {certification.credentialId.trim()}
                      </span>
                    )}
                    {hasUrl && href && (
                      <span>
                        {certification.credentialId?.trim() && " · "}
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2563eb]"
                        >
                          View Credential
                        </a>
                      </span>
                    )}
                  </p>
                )}
              </div>
            );
          })}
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
      <section className="mb-4">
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
                <h3 className="mb-0.5 text-[11.5px] font-bold text-[#0f172a]">
                  {achievement.title}
                </h3>

                {(achievement.issuingOrganization?.trim() ||
                  achievement.achievementType?.trim() ||
                  achievement.date) && (
                  <p className="mb-0.5 text-[10.5px] leading-[1.38] text-[#475569]">
                    {achievement.issuingOrganization?.trim() && (
                      <strong className="font-semibold text-[#334155]">
                        {achievement.issuingOrganization.trim()}
                      </strong>
                    )}
                    {achievement.achievementType?.trim() && (
                      <span>
                        {achievement.issuingOrganization?.trim() ? " · " : ""}
                        {achievement.achievementType.trim()}
                      </span>
                    )}
                    {achievement.date && (
                      <span>
                        {(achievement.issuingOrganization?.trim() ||
                          achievement.achievementType?.trim()) &&
                          " · "}
                        {achievement.date}
                      </span>
                    )}
                  </p>
                )}

                {achievement.description?.trim() && (
                  <p className="mb-0.5 whitespace-pre-line text-[11px] leading-[1.38] text-[#475569]">
                    {achievement.description}
                  </p>
                )}

                {hasUrl && href && (
                  <p className="text-[10.5px] leading-[1.38]">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563eb]"
                    >
                      View Credential
                    </a>
                  </p>
                )}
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
      <section className="mb-4">
        {renderSectionHeading("Languages")}

        <div className="space-y-2">
          {rows.map((pair, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-2 gap-x-2">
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
                    <h3 className="mb-0.5 text-[11.5px] font-bold text-[#0f172a]">
                      {language.language}
                    </h3>
                    {language.nativeLanguage && (
                      <p className="text-[10px] font-semibold text-[#475569]">
                        Native
                      </p>
                    )}
                    {levels.map((line, lineIndex) => (
                      <p
                        key={lineIndex}
                        className="text-[10px] leading-[1.35] text-[#475569]"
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

  return (
    <div className="mx-auto aspect-210/297 w-full max-w-148.75 overflow-y-auto bg-white px-10.5 py-9.5 font-sans text-[12px] leading-[1.42] text-[#1e293b] shadow-md">
      <ResumePreviewHeader content={content} variant="modern" />

      <div className="grid grid-cols-[1.78fr_1fr] gap-4">
        {/* Main column */}
        <div className="min-w-0 pr-1">
          {mainSections.map((section) => {
            switch (section.section) {
              case "PROFESSIONAL_SUMMARY":
                return renderProfessionalSummary();
              case "EXPERIENCE":
                return renderExperience();
              case "PROJECTS":
                return renderProjects();
              case "EDUCATION":
                return renderEducation();
              case "CUSTOM_SECTIONS":
                return renderCustomSections();
              default:
                return null;
            }
          })}
        </div>

        {/* Sidebar */}
        <div className="min-w-0 border-l border-[#e2e8f0] pl-4">
          {sidebarSections.map((section) => {
            switch (section.section) {
              case "SKILLS":
                return renderSkills();
              case "CERTIFICATIONS":
                return renderCertifications();
              case "ACHIEVEMENTS":
                return renderAchievements();
              case "LANGUAGES":
                return renderLanguages();
              default:
                return null;
            }
          })}
        </div>
      </div>
    </div>
  );
}
