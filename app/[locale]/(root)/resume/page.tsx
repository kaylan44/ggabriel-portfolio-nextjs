import { Metadata } from "next";

import { getI18n } from "@/locales/server";

import PageContainer from "@/components/common/page-container";
import { getPagesConfig } from "@/config/pages";
import ResumeCard from "@/components/resume/resume-card";


export async function generateMetadata(): Promise<Metadata> {
  const i18n = await getI18n();
  return {
    title: i18n('resume.title'),
    description: i18n('resume.metadata.description'),
  };
}

export default async function ResumePage() {
  const pagesConfig = await getPagesConfig();

  return (
    <PageContainer
      title={pagesConfig.resume.title}
      description={pagesConfig.resume.description}
    >
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1">
          <ResumeCard />
        </div>
      </div>
    </PageContainer>
  );
}
