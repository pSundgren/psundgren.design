import React from "react";

import { ContactMe } from "../sections/ContactMe";
import { CreativeCatalogueFragment } from "../sections/CreativeCatalogue";
import { CatalogueHero } from "../sections/Hero";
import { ProjectDescription } from "../sections/ProjectDescription";
import {
  Colors,
  Logo,
  Mockups,
  Typography,
} from "../sections/Presentations";
import { projectsById } from "../../data/projects";

const presentationComponents = {
  logo: Logo,
  typography: Typography,
  colors: Colors,
  mockups: Mockups,
};

const CatalogueProject = ({ project }) => {
  const { page } = project;
  const relatedProjects = project.relatedProjectIds.map(
    (projectId) => projectsById[projectId]
  );

  return (
    <section id={project.id}>
      <CatalogueHero
        title={page.title}
        desc={project.heroDescription}
        roles={page.roles}
      />
      <ProjectDescription
        desc={page.overview}
        research={page.research}
        findings={page.findings}
        result={page.result}
        showResearch={project.showResearch !== false}
      />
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
