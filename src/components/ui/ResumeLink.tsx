"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/i18n/Language";

const files = {
  fr: "CV_Amina_EL_HADDAD_Data_IA_Logiciel_FR.pdf",
  en: "Resume_Amina_EL_HADDAD_Data_AI_Software_EN.pdf",
};

type ResumeLinkProps = {
  action: "view" | "download";
  icon: ReactNode;
  className: string;
  onClick?: () => void;
};

export function ResumeLink({ action, icon, className, onClick }: ResumeLinkProps) {
  const { language, t } = useLanguage();
  const filename = files[language];
  const download = action === "download";

  return (
    <a
      href={`/${filename}`}
      hrefLang={language}
      type="application/pdf"
      download={download ? filename : undefined}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      onClick={onClick}
      className={className}
    >
      {icon}
      {download ? t("Download Resume") : t("View Resume")}
    </a>
  );
}
