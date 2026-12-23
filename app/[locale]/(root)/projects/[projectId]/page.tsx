import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import { getCurrentLocale, getI18n } from "@/locales/server";
import ProjectDescription from "@/components/projects/project-description";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { PhoneGallery } from "@/components/ui/phone-frame";
import { getProjects } from "@/config/projects";
import { cn, formatDateFromObj } from "@/lib/utils";

interface ProjectPageProps {
  params: {
    projectId: string;
  };
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const projects = await getProjects();
  const project = projects.find((val) => val.id === params.projectId);
  if (!project) return {};
  return {
    title: project.companyName,
    description: project.shortDescription,
  };
}

export default async function Project({ params }: ProjectPageProps) {
  const locale = await getCurrentLocale();
  const t = await getI18n();

  const projects = await getProjects();
  const project = projects.find((val) => val.id === params.projectId);
  if (!project) {
    redirect(`/${locale}/projects`);
  }

  return (
    <article className="container relative max-w-3xl py-6 lg:py-10">
      <Link
        href={`/${locale}/projects`}
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute left-[-200px] top-14 hidden xl:inline-flex"
        )}
      >
        <Icons.chevronLeft className="mr-2 h-4 w-4" />
        {t('common.allProjects')}
      </Link>
      <div>
        <time
          dateTime={new Date(project.startDate).toISOString()}
          className="block text-sm text-muted-foreground"
        >
          {formatDateFromObj(project.startDate, locale)}
        </time>
        <h1 className="flex items-center justify-between mt-2 font-heading text-4xl leading-tight lg:text-5xl">
          {project.companyName}
          <div className="flex items-center">
            {project.githubLink && (
              <CustomTooltip text={t('common.sourceCodeTooltip')}>
                <Link href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.companyName} - GitHub`}>
                  <Icons.gitHub className="w-6 ml-4 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
            {project.websiteLink && (
              <CustomTooltip text={t('common.websiteTooltip')}>
                <Link href={project.websiteLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.companyName} - ${t('common.link')}`}>
                  <Icons.externalLink className="w-6 ml-4 text-muted-foreground hover:text-foreground " />
                </Link>
              </CustomTooltip>
            )}
          </div>
        </h1>
        <ChipContainer textArr={project.category} />
      </div>

      <Image
        src={project.companyLogoImg}
        alt={project.companyName}
        width={720}
        height={405}
        className="my-8 rounded-md border bg-muted transition-colors"
        priority
      />
      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          {t('common.techStack')}
        </h2>
        <ChipContainer textArr={project.techStack} />
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          {t('common.link')}
        </h2>
        {/* {<project.descriptionComponent />} */}
        <p className="mt-3 text-lg font-medium break-all">
          <Link className="text-blue-600 hover:text-blue-800 underline"
            target="_blank"
            rel="noopener noreferrer"
            href={project.websiteLink}>
            {project.websiteLink.replace(/\/$/, "")}
          </Link>
        </p>
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          {t('common.description')}
        </h2>
        {/* {<project.descriptionComponent />} */}
        <ProjectDescription
          paragraphs={project.descriptionDetails.paragraphs}
          bullets={project.descriptionDetails.bullets}
          sections={project.descriptionDetails.sections}
        />
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-3">
          {t('common.overview')}
        </h2>
        {project.pagesInfoArr.map((page, ind) => (
          <div key={ind}>
            <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-5">
              <Icons.star className="h-5 w-5 mr-2" /> {page.title}
            </h3>
            <div>
              <p>{page.description}</p>

              {/* ------ Project images ------ */}
              {page.imgDisplay === "phone" ? (
                <PhoneGallery images={page.imgArr} alt={page.title} />
              ) : (
                page.imgArr.map((img, ind) => (
                  <Image
                    src={img}
                    key={ind}
                    alt={`${project.companyName} - ${page.title} ${ind + 1}`}
                    width={720}
                    height={405}
                    className="my-4 rounded-md border bg-muted transition-colors"
                    priority
                  />
                ))
              )}


              {/* ------ Project videos ------ */}
              {page.videoSrc && (
                <div>
                  <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-3">
                    <Icons.video className="h-5 w-5 mr-2" /> {t('common.video')}
                  </h3>
                  <video controls muted loop playsInline className="w-full h-auto">
                    <source src={page.videoSrc} type="video/mp4" />
                    {t('common.videoUnsupported')}
                  </video>
                </div>
              )}


              {/* ------ Project arcade demo ------ */}
              {page.arcadeSrc && (
                <div style={{ position: 'relative', paddingBottom: 'calc(45.79861111111111% + 41px)', height: '0', width: '100%' }}>
                  <iframe
                    src={page.arcadeSrc}
                    title={`${project.companyName} - ${page.title}`}
                    loading="lazy"
                    allowFullScreen
                    allow="clipboard-write"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', colorScheme: 'light' }}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>



      {/*               
              <div style={{ position: 'relative', paddingBottom: 'calc(62.5% + 41px)', height: '0', width: '100%' }}>
                <iframe
                  src="https://demo.arcade.software/xyLgIw9sOKnV0WAUl75M?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true"
                  title="Mobile : BaliJewelry"
                  frameBorder="0"
                  loading="lazy"
                  allowFullScreen
                  allow="clipboard-write"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', colorScheme: 'light' }}
                />
              </div>

              <div style={{ position: 'relative', paddingBottom: 'calc(45.79861111111111% + 41px)', height: '0', width: '100%' }}>
                <iframe
                  src="https://demo.arcade.software/1m80zVyE9TuNDnaf6PcI?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true"
                  title="Desktop : BaliJewelry Overview"
                  frameBorder="0"
                  loading="lazy"
                  allowFullScreen
                  allow="clipboard-write"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', colorScheme: 'light' }}
                />
              </div> */}


      <hr className="mt-12" />
      <div className="flex justify-center py-6 lg:py-10">
        <Link
          href={`/${locale}/projects`}
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          <Icons.chevronLeft className="mr-2 h-4 w-4" />
          {t('common.allProjects')}
        </Link>
      </div>
    </article>
  );
}
