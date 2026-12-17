import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import ExperienceCard from "@/components/experience/experience-card";
import SkillsCard from "@/components/skills/skills-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { getExperiences } from "@/config/experience";
import { getPagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { githubProfileLink, linkedinProfileLink, whatsappLink } from "@/config/socials";
import { getfeaturedSkills } from "@/config/skills";
import { cn } from "@/lib/utils";
import profileImg from "@/public/profile-img.png";
import { getCurrentLocale, getI18n } from "@/locales/server";
import { getFeaturedProjects } from "@/config/projects";
import ProjectCard from "@/components/projects/project-card";

export async function generateMetadata(): Promise<Metadata> {
  const i18n = await getI18n();
  return {
    title: {
      absolute: `${siteConfig.authorName} | ${i18n('siteConfig.jobTitle')}`,
    },
    description: i18n('siteConfig.jobDescription'),
    alternates: {
      canonical: siteConfig.url,
    },
  };
}

export default async function IndexPage() {

  const locale = await getCurrentLocale();

  // Translation
  const i18n = await getI18n()
  const pagesConfig = await getPagesConfig();
  const featuredProjects = await getFeaturedProjects();
  const experiences = await getExperiences();

  // Structured data for personal portfolio
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authorName,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    jobTitle: i18n('siteConfig.jobTitle'),
    jobDescription: i18n('siteConfig.jobDescription'),
  };

  // Structured data for website as a software application (template)
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Next.js Portfolio Template",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: siteConfig.authorName,
      url: siteConfig.url,
    },
  };

  // Get translated skills list
  const featuredSkills = await getfeaturedSkills()

  return (
    <ClientPageWrapper>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="schema-software"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <section className="space-y-6 pb-8 pt-6 mb-0 md:pb-12 md:py-20 lg:py-32 h-screen flex items-center">
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center -mt-20">
          <Image
            src={profileImg}
            height={100}
            width={100}
            sizes="100vw"
            className="bg-primary rounded-full mb-0 h-auto md:mb-2 w-[60%] max-w-[16rem] border-8 border-primary"
            alt={`${personSchema.name} - ${personSchema.jobTitle} Portfolio`}
            priority
          />
          <AnimatedText
            as="h2"
            delay={0.2}
            className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {personSchema.name}
          </AnimatedText>
          <AnimatedText
            as="h3"
            delay={0.4}
            className="font-heading text-base sm:text-xl md:text-xl lg:text-2xl"
          >
            {personSchema.jobTitle}
          </AnimatedText>
          <div className="mt-4 max-w-[55rem] text-center">
            <p className="leading-normal text-muted-foreground text-sm sm:text-base">
              {personSchema.jobDescription}
            </p>
          </div>

          <div className="flex flex-col mt-5 items-center justify-center sm:flex-row gap-3">
            <AnimatedText delay={0.8}>
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: "default",
                    size: "lg",
                  })
                )}
                aria-label={`${i18n('common.contact')} ${personSchema.name} (WhatsApp)`}
              >
                <Icons.whatsapp className="w-4 h-4 mr-2" /> {i18n('common.contact')}
              </Link>
            </AnimatedText>
            <AnimatedText delay={0.9} className="flex gap-3">
              <Link
                href={githubProfileLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="GitHub"
              >
                <Icons.gitHub className="w-4 h-4 mr-2" /> GitHub
              </Link>
              <Link
                href={linkedinProfileLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="LinkedIn"
              >
                <Icons.linkedin className="w-4 h-4 mr-2" /> LinkedIn
              </Link>
            </AnimatedText>
          </div>
          <AnimatedText delay={1.2}>
            <Icons.chevronDown className="h-6 w-6 mt-5" />
          </AnimatedText>
        </div>
      </section>

      {/* Projects Section */}
      {/* -------------------------- */}
      <AnimatedSection
        direction="right"
        className="container bg-muted space-y-6 py-10 my-14"
        id="projects"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.projects.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.projects.description}
          </AnimatedText>
        </div>
        <div className="mx-auto grid justify-center gap-4 md:w-full lg:grid-cols-3">
          {featuredProjects.map((exp, index) => (
            <AnimatedSection
              key={exp.id}
              delay={0.1 * (index + 1)}
              direction="up"
              className={index >= 3 ? "hidden lg:block" : ""}
            >
              <ProjectCard project={exp} />
            </AnimatedSection>
          ))}
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href={`/${locale}/projects`}>
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> {i18n('common.viewAll')}
            </Button>
          </Link>
        </AnimatedText>
        {<div className="mx-auto text-center md:max-w-[58rem]">
          <p className="leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            {i18n('common.projectsSeeAll')}
          </p>
        </div>}
      </AnimatedSection>

      {/* Experience Section */}
      {/* -------------------------- */}
      <AnimatedSection
        direction="left"
        className="container space-y-6 py-10 my-14"
        id="experience"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.experience.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.experience.description}
          </AnimatedText>
        </div>
        <div className="mx-auto grid justify-center gap-4 md:w-full lg:grid-cols-3">
          {experiences.slice(0, 3).map((experience, index) => (
            <AnimatedSection
              key={experience.id}
              delay={0.1 * (index + 1)}
              direction="up"
            >
              <ExperienceCard experience={experience} />
            </AnimatedSection>
          ))}
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href={`/${locale}/experience`}>
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> {i18n('common.viewAll')}
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      {/* Skills Section */}
      {/* -------------------------- */}
      <AnimatedSection
        className="container space-y-6 bg-muted py-10"
        id="skills"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.skills.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.skills.description}
          </AnimatedText>
        </div>
        <SkillsCard skills={featuredSkills} />
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href={`/${locale}/skills`}>
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> {i18n('common.viewAll')}
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
