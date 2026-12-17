import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import SkillsCard from "@/components/skills/skills-card";
import { getSkills } from "@/config/skills";
import { getI18n } from "@/locales/server";
import { getPagesConfig } from "@/config/pages";

export async function generateMetadata(): Promise<Metadata> {
  const i18n = await getI18n();
  return {
    title: i18n('skills.title'),
    description: i18n('skills.metadata.description'),
  };
}

export default async function SkillsPage() {
  // Translation
  const i18n = await getI18n();

  const skills = await getSkills();
  const pagesConfig = await getPagesConfig();


  return (
    <PageContainer
      title={pagesConfig.skills.title}
      description={i18n('skills.summary')}
    >
      <SkillsCard skills={skills} />
    </PageContainer>
  );
}
