import React from "react";

import { ContactMe } from "../sections/ContactMe";
import { CreativeCatalogueFragment } from "../sections/CreativeCatalogue";
import { CatalogueHero } from "../sections/Hero";
import { ProjectDescription } from "../sections/ProjectDescription";
import { Colors, Logo, Mockups, Typography } from "../sections/Presentations";
import { projectsById } from "../../data/projects";
import Section from "../../components/common/Section";
import SVG from "../../assets/svgs/SVG";

const presentationComponents = {
  logo: Logo,
  typography: Typography,
  colors: Colors,
  mockups: Mockups,
};

const CatalogueProject = ({ project }) => {
  const { page } = project;
  const relatedProjects = project.relatedProjectIds.map(
    (projectId) => projectsById[projectId],
  );

  return (
    <section id={project.id}>
      <CatalogueHero
        title={page.title}
        desc={page.overview}
        tools={page.tools}
        roles={page.roles}
        cover={project.cover}
        coverAlt={project.coverAlt}
      />
      <Section p="py-36">
        <div className="flex flex-col lg:space-y-14 space-y-24 justify-between align-center w-[80%] mx-auto">
          <div className="flex flex-col lg:flex-row w-full mx-auto">
            <p className="text-neutral-500 font-secondary my-2 text-2xl w-[600px] whitespace-pre-line">
              The Problem
            </p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line w-full">
              {page.problem}
            </p>
          </div>
          <div className="flex flex-col lg:flex-row w-full mx-auto space-y-3">
            <p className="text-neutral-500 font-secondary text-2xl w-[600px] my-2">
              My Role
            </p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line w-full">
              {page.myRole}
            </p>
          </div>
          <div className="flex flex-col lg:flex-row w-full mx-auto space-y-3">
            <p className="text-neutral-500 font-secondary text-2xl w-[600px] my-2">
              The Process
            </p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line w-full">
              {page.process}
            </p>
          </div>
        </div>
      </Section>

      <Section p="py-36">
        <div className="flex flex-col lg:flex-row lg:space-y-0 space-y-14 justify-between align-center">
          <div className="w-full max-w-[800px] text-center mx-auto space-y-3">
            <p className="text-neutral-500 font-secondary">Key Features</p>
            {page.keyFeatures.map((feature, index) => (
              <p
                key={index}
                className="text-2xl text-neutral-900 whitespace-pre-line"
              >
                {feature}
              </p>
            ))}
          </div>
        </div>
      </Section>
      <Section p="py-36">
        <div className="flex flex-col lg:flex-row lg:space-y-0 space-y-14 justify-between align-center">
          <div className="w-full max-w-[800px] text-center mx-auto space-y-3">
            <p className="text-neutral-500 font-secondary">Outcome & Metrics</p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line">
              {page.outcome}
            </p>
            {page.outcomeMetrics &&
              page.outcomeMetrics.map(({ label, value }, index) => (
                <p
                  key={index}
                  className="text-2xl text-neutral-900 whitespace-pre-line"
                >
                  {label}: {value}
                </p>
              ))}
          </div>
        </div>
      </Section>
      {project.presentationSections.map((section) => {
        const Presentation = presentationComponents[section];
        return <Presentation key={section} type={project.id} />;
      })}
      {project.ending === "contact" ? (
        <ContactMe />
      ) : (
        <CreativeCatalogueFragment projectList={relatedProjects} />
      )}
    </section>
  );
};

export default CatalogueProject;
