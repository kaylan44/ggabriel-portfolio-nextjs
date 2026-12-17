import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import { getCurrentLocale } from "@/locales/server";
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


export default async function Project({ params }: ProjectPageProps) {
  const locale = await getCurrentLocale();

  let projects = await getProjects();
  let project = projects.find((val) => val.id === params.projectId);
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
        All Projects
      </Link>
      <div>
        <time
          dateTime={Date.now().toString()}
          className="block text-sm text-muted-foreground"
        >
          {formatDateFromObj(project.startDate)}
        </time>
        <h1 className="flex items-center justify-between mt-2 font-heading text-4xl leading-tight lg:text-5xl">
          {project.companyName}
          <div className="flex items-center">
            {project.githubLink && (
              <CustomTooltip text="Link to the source code.">
                <Link href={project.githubLink} target="_blank">
                  <Icons.gitHub className="w-6 ml-4 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
            {project.websiteLink && (
              <CustomTooltip text="Please note that some project links may be temporarily unavailable.">
                <Link href={project.websiteLink} target="_blank">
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
          Tech Stack
        </h2>
        <ChipContainer textArr={project.techStack} />
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          Link
        </h2>
        {/* {<project.descriptionComponent />} */}
        <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-3">
          <Link className="text-blue-600 hover:text-blue-800 underline"
            target="_blank"
            rel="noopener noreferrer"
            href={project.websiteLink}>
            {project.websiteLink}
          </Link>
        </h3>
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          Description
        </h2>
        {/* {<project.descriptionComponent />} */}
        <ProjectDescription
          paragraphs={project.descriptionDetails.paragraphs}
          bullets={project.descriptionDetails.bullets}
        />
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-3">
          Page Info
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
                    alt={img}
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
                    <Icons.video className="h-5 w-5 mr-2" /> Video
                  </h3>
                  <video controls muted loop playsInline className="w-full h-auto">
                    <source src={page.videoSrc} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}


              {/* ------ Project arcade demo ------ */}
              {page.arcadeSrc && (
                <div style={{ position: 'relative', paddingBottom: 'calc(45.79861111111111% + 41px)', height: '0', width: '100%' }}>
                  <iframe
                    src={page.arcadeSrc}
                    title="Desktop : BaliJewelry Overview"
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
          All Projects
        </Link>
      </div>
    </article>
  );
}
