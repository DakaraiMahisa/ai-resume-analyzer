import type { ResumeContent } from "@/modules/candidate-resume/types/candidate-resume.types";

interface ResumePreviewHeaderProps {
  content: ResumeContent;
  variant?: "minimal" | "professional" | "modern";
}

function formatLinkText(url: string): string {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    const host = parsed.hostname.replace(/^www\./, "");
    const path = parsed.pathname.replace(/\/+$/, "");
    if (!path || path === "/") {
      return host;
    }
    const parts = path.split("/").filter(Boolean);
    return parts[parts.length - 1] || host;
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");
  }
}

export function ResumePreviewHeader({
  content,
  variant = "minimal",
}: ResumePreviewHeaderProps) {
  const personalInfo = content.personalInfo;
  const configuration = content.personalInfoConfiguration;

  const showPersonalInformation =
    content.sectionConfiguration?.find(
      (item) => item.section === "PERSONAL_INFORMATION",
    )?.visible ?? true;

  if (!showPersonalInformation) {
    return null;
  }

  const contactItems: Array<{
    key: string;
    label: string;
    value: string;
    href?: string;
  }> = [];

  if ((configuration?.showEmail ?? true) && personalInfo?.email?.trim()) {
    contactItems.push({
      key: "email",
      label: "Email:",
      value: personalInfo.email.trim(),
    });
  }

  if ((configuration?.showPhone ?? true) && personalInfo?.phone?.trim()) {
    contactItems.push({
      key: "phone",
      label: "Phone:",
      value: personalInfo.phone.trim(),
    });
  }

  if ((configuration?.showLocation ?? true) && personalInfo?.location?.trim()) {
    contactItems.push({
      key: "location",
      label: "Location:",
      value: personalInfo.location.trim(),
    });
  }

  if ((configuration?.showLinkedin ?? true) && personalInfo?.linkedin?.trim()) {
    const raw = personalInfo.linkedin.trim();
    contactItems.push({
      key: "linkedin",
      label: "LinkedIn:",
      value: formatLinkText(raw),
      href: raw.startsWith("http") ? raw : `https://${raw}`,
    });
  }

  if ((configuration?.showGithub ?? true) && personalInfo?.github?.trim()) {
    const raw = personalInfo.github.trim();
    contactItems.push({
      key: "github",
      label: "GitHub:",
      value: formatLinkText(raw),
      href: raw.startsWith("http") ? raw : `https://${raw}`,
    });
  }

  if (
    (configuration?.showPortfolioUrl ?? true) &&
    personalInfo?.portfolioUrl?.trim()
  ) {
    const raw = personalInfo.portfolioUrl.trim();
    contactItems.push({
      key: "portfolio",
      label: "Portfolio:",
      value: formatLinkText(raw),
      href: raw.startsWith("http") ? raw : `https://${raw}`,
    });
  }

  const borderClass =
    variant === "professional"
      ? "border-b-2 border-[#1e3a5f]"
      : variant === "modern"
        ? "border-b-[1.5px] border-[#cbd5e1]"
        : "border-b border-[#d1d5db]";

  const titleColorClass =
    variant === "modern"
      ? "text-[#5b46e6] font-semibold"
      : "text-[#4b5563] font-medium";

  return (
    <header className={`mb-5 pb-3.5 ${borderClass}`}>
      <h1 className="mb-1 text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111827]">
        {personalInfo?.fullName?.trim() || "Candidate Name"}
      </h1>

      {(configuration?.showProfessionalTitle ?? true) &&
        personalInfo?.professionalTitle?.trim() && (
          <p className={`mb-2.5 text-[13px] leading-snug ${titleColorClass}`}>
            {personalInfo.professionalTitle.trim()}
          </p>
        )}

      <div className="grid grid-cols-3 gap-x-3 gap-y-1 text-[11px] leading-[1.45] text-[#374151]">
        {contactItems.map((item) => (
          <span
            key={item.key}
            className="truncate whitespace-nowrap"
            title={item.href ?? item.value}
          >
            <strong className="font-semibold text-[#111827]">
              {item.label}{" "}
            </strong>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#9ca3af] text-[#111827]"
              >
                {item.value}
              </a>
            ) : (
              <span>{item.value}</span>
            )}
          </span>
        ))}
      </div>
    </header>
  );
}
