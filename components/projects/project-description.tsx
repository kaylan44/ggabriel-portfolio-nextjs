import React from "react";

import { DescriptionDetailsInterface } from "@/config/projects";

const ProjectDescription: React.FC<DescriptionDetailsInterface> = ({
  paragraphs,
  bullets,
  sections,
}) => {
  return (
    <div>
      {paragraphs.map((paragraph, index) => (
        <p className="mb-4" key={index}>
          {paragraph}
        </p>
      ))}
      {bullets.length > 0 && (
        <ul className="list-disc pl-6 mt-4">
          {bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ))}
        </ul>
      )}
      {sections?.map((section) => (
        <section className="mt-6" key={section.title}>
          <h3 className="font-heading text-xl leading-tight mb-2">
            {section.title}
          </h3>
          <ProjectDescription
            paragraphs={section.paragraphs}
            bullets={section.bullets}
          />
        </section>
      ))}
    </div>
  );
};

export default ProjectDescription;
