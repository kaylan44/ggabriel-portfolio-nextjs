"use client";

import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { useCurrentLocale, useI18n } from "@/locales/client";
import { Button } from "@/components/ui/button";
import { ProjectInterface } from "@/config/projects";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const locale = useCurrentLocale();
  const t = useI18n();
  return (
    <div className="relative p-6 max-w-sm bg-background border border-border rounded-lg">
      <div className="relative w-full h-[160px] sm:h-[220px]">
        <Image
          className="rounded-lg border border-border object-cover object-top"
          src={project.companyLogoImg}
          alt={project.companyName}
          fill
        />
      </div>
      <div className="pt-5 space-y-3">
        <h5 className="text-2xl font-bold tracking-tight text-foreground">
          {project.companyName}
        </h5>
        <p className="line-clamp-3 font-normal text-muted-foreground">
          {project.shortDescription}
        </p>
        <div className="flex gap-2 overflow-x-auto flex-nowrap no-scrollbar">
          {project.category.map((cat, i) => (
            <div key={i} className="center relative shrink-0 inline-block select-none whitespace-nowrap rounded-md py-2 px-3 align-baseline font-sans text-xs font-bold leading-none text-primary border border-border bg-background">
              {cat}
            </div>
          ))}
        </div>
        <Link href={`/${locale}/projects/${project.id}`}>
          <Button variant={"default"} className="mt-2">
            {t('common.readMore')}
            <Icons.chevronRight className="w-4 ml-1" />
          </Button>
        </Link>
      </div>
      <div className="absolute bottom-4 right-4 p-3 rounded-full bg-background border border-border">
        {project.type === "Personal" ? (
          <Icons.userFill className="h-4 w-4" />
        ) : (
          <Icons.work className="h-4 w-4" />
        )}
      </div>
    </div>
  );
}
