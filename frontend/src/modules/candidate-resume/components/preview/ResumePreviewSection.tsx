import type { ReactNode } from "react";

interface ResumePreviewSectionProps {
  title: string;
  children: ReactNode;
}

export function ResumePreviewSection({
  title,
  children,
}: ResumePreviewSectionProps) {
  return (
    <section className="mb-5">
      <h2 className="mb-3 border-b border-[#d9e0e3] pb-1 text-sm font-bold uppercase tracking-wider text-[#176b73]">
        {title}
      </h2>

      {children}
    </section>
  );
}
