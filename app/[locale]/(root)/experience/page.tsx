import { Metadata } from "next";

import { getI18n } from "@/locales/server";

import PageContainer from "@/components/common/page-container";
import Timeline from "@/components/experience/timeline";
import { getExperiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import { getPagesConfig } from "@/config/pages";

export async function generateMetadata(): Promise<Metadata> {
  const i18n = await getI18n();
  return {
    title: i18n('experience.title'),
    description: i18n('experience.metadata.description'),
    alternates: {
      canonical: `${siteConfig.url}/experience`,
    },
  };
}

export default async function ExperiencePage() {
  const [pagesConfig, experiences] = await Promise.all([
    getPagesConfig(),
    getExperiences(),
  ]);

  return (
    <PageContainer
      title={pagesConfig.experience.title}
      description={pagesConfig.experience.description}
    >
      <Timeline experiences={experiences} />
    </PageContainer>
  );
}
