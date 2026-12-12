import React from "react";

import { ContactMe } from "../sections/ContactMe";
import { CreativeCatalogueFragment } from "../sections/CreativeCatalogue";
import { CatalogueHero } from "../sections/Hero";
import { Colors, Logo, Mockups, Typography } from "../sections/Presentations";
import { projectsById } from "../../data/projects";
import Section from "../../components/common/Section";
import {
  RevealStaggeredInView,
  RevealEqualInView,
} from "../../components/common/Reveal";
import processIcon from "../../assets/svgs/process-icon.svg";
import myRoleIcon from "../../assets/svgs/my-role-icon.svg";
import problemIcon from "../../assets/svgs/the-problem-icon.svg";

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
        date={page.date}
        title={page.title}
        desc={page.overview}
        tools={page.tools}
        roles={page.roles}
        cover={project.cover}
        coverAlt={project.coverAlt}
      />
      <Section p="py-36">
        <div className="flex flex-col lg:space-y-14 space-y-24 justify-between align-center w-[80%] mx-auto">
          <RevealEqualInView motionClass="flex flex-col lg:flex-row w-full mx-auto">
            <div className="flex flex-row w-[600px] my-2 justify-start align-center space-x-6">
              <img
                src={problemIcon}
                alt=""
                className="w-10 h-10 -translate-y-1"
              />
              <p className="text-neutral-500 font-secondary text-lg">
                The Problem
              </p>
            </div>
            <p className="text-2xl text-neutral-900 whitespace-pre-line w-full">
              {page.problem}
            </p>
          </RevealEqualInView>
          <RevealEqualInView motionClass="flex flex-col lg:flex-row w-full mx-auto space-y-3">
            <div className="flex flex-row w-[600px] my-2 justify-start align-center space-x-6">
              <img
                src={myRoleIcon}
                alt=""
                className="w-10 h-10 -translate-y-1"
              />
              <p className="text-neutral-500 font-secondary text-lg">My Role</p>
            </div>
            <p className="text-2xl text-neutral-900 whitespace-pre-line w-full">
              {page.myRole}
            </p>
          </RevealEqualInView>
          <RevealEqualInView motionClass="flex flex-col lg:flex-row w-full mx-auto space-y-3">
            <div className="flex flex-row w-[600px] my-2 justify-start align-center space-x-6">
              <img
                src={processIcon}
                alt=""
                className="w-10 h-10 -translate-y-1"
              />
              <p className="text-neutral-500 font-secondary text-lg">
                The Process
              </p>
            </div>
            <p className="text-2xl text-neutral-900 whitespace-pre-line w-full">
              {page.process}
            </p>
          </RevealEqualInView>
        </div>
      </Section>

      <Section p="py-36">
        <div className="flex flex-col lg:flex-row lg:space-y-0 space-y-14 justify-between align-center">
          <div className="w-full text-center mx-auto space-y-3">
            <p className="text-neutral-500 text-lg pb-14 font-secondary">
              Key Features
            </p>
            <RevealStaggeredInView
              stagger={0.3}
              motionClass="flex lg:flex-row gap-12 flex-wrap justify-center align-start"
            >
              {page.keyFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex text-start p-6 justify-center align-center bg-[#FFFF99] rounded-lg w-[300px] min-h-[300px] shadow-lg"
                >
                  <p className="text-2xl text-neutral-900 whitespace-pre-line">
                    {feature}
                  </p>
                </div>
              ))}
            </RevealStaggeredInView>
          </div>
        </div>
      </Section>
      <Section p="py-36">
        <div className="flex flex-col lg:flex-row lg:space-y-0 space-y-14 justify-between align-center">
          <RevealStaggeredInView
            stagger={0.3}
            motionClass="w-full max-w-[800px] text-center mx-auto space-y-6"
          >
            <p className="text-neutral-500 font-secondary text-lg">
              Outcome & Metrics
            </p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line">
              {page.outcome}
            </p>
          </RevealStaggeredInView>
        </div>
      </Section>
      <div className="pt-36" />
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
