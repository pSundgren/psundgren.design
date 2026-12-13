import React, { useState } from "react";
import { Link } from "react-router-dom";

import Section from "../../components/common/Section";
import {
  RevealStaggeredInView,
  RevealEqualInView,
} from "../../components/common/Reveal";
import { projects } from "../../data/projects";
import { toolImages } from "./Hero";

export const CreativeCatalogue = () => {
  const [selectedTools, setSelectedTools] = useState([]);
  const featuredProjects = projects.filter((project) => project.featured);
  const tools = [
    ...new Set(featuredProjects.flatMap((project) => project.page.tools)),
  ]
    .filter(
      (tool) =>
        !["React Native", "Gluestack", "Adobe Illustrator"].includes(tool),
    )
    .sort((firstTool, secondTool) => firstTool.localeCompare(secondTool));
  const filteredProjects =
    selectedTools.length === 0
      ? featuredProjects
      : featuredProjects.filter((project) =>
          selectedTools.some((tool) =>
            (tool === "React" ? ["React", "React Native"] : [tool]).some(
              (projectTool) => project.page.tools.includes(projectTool),
            ),
          ),
        );

  const toggleTool = (tool) => {
    setSelectedTools((selected) =>
      selected.includes(tool)
        ? selected.filter((selectedTool) => selectedTool !== tool)
        : [...selected, tool],
    );
  };

  return (
    <Section p="pt-0 pb-48">
      <div className="flex flex-col gap-14">
        <RevealStaggeredInView motionClass="space-y-6">
          <h1 className="font-secondary text-lg text-gray-500">My works</h1>
          <h2 className="text-3xl text-gray-700">
            Take part of my{" "}
            <span className="font-secondary italic">creative catalogue</span>
          </h2>
        </RevealStaggeredInView>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-secondary text-gray-500">Filter by tool</p>
            {/*selectedTools.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedTools([])}
                className="text-sm text-gray-500 underline underline-offset-4 hover:text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
              >
                Clear filters
              </button>
            )*/}
          </div>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => {
              const isSelected = selectedTools.includes(tool);

              return (
                <button
                  key={tool}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleTool(tool)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 ${
                    isSelected
                      ? "bg-neutral-700 text-neutral-50"
                      : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                  }`}
                >
                  {toolImages[tool] && (
                    <img
                      src={toolImages[tool]}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 object-contain"
                    />
                  )}
                  {tool}
                </button>
              );
            })}
          </div>
        </div>
        <ul
          key={selectedTools.join("|")}
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-28 gap-y-14"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </ul>
      </div>
    </Section>
  );
};

export const CreativeCatalogueFragment = ({ projectList }) => {
  return (
    <Section p="pt-0 pb-48">
      <div className="flex flex-col gap-14">
        <RevealStaggeredInView motionClass="space-y-6">
          <h1 className="font-secondary text-lg text-gray-500">
            Want to see more?
          </h1>
          <h2 className="text-3xl text-gray-700">
            Check out some of my{" "}
            <span className="font-secondary italic">other work</span>
          </h2>
        </RevealStaggeredInView>
        {projectList && (
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-28 gap-y-14">
            {projectList.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
};

const ProjectCard = ({ project, index }) => {
  return (
    <li className="transition-all duration-500 ease-out cursor-pointer">
      <Link to={project.path} className="block">
        <RevealEqualInView>
          <div
            className={`flex flex-col space-y-6 group ${
              index % 2 === 0 ? "lg:mt-28" : ""
            }`}
          >
            <div
              className={`relative overflow-hidden shadow-md transition-all duration-500 ease-out rounded-xl group-hover:rotate-0`}
            >
              <img
                src={project.cover}
                alt={project.coverAlt}
                className="aspect-auto object-cover object-left-top transition-all duration-500 ease-out lg:group-hover:scale-105"
              />
              {project.markAsRelevant && (
                <div className="absolute rounded-md bottom-4 left-4 py-2.5 px-2 text-xs bg-neutral-700/30 backdrop-blur-sm">
                  <div className="bg-emerald-300 w-2 h-2 rounded-full mr-2 inline-block shadow shadow-emerald-300/50" />
                  <span className="text-neutral-50 font-primary">
                    Most relevant
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col space-y-3">
              <div className="flex flex-row space-x-6">
                <div className="flex flex-row items-center space-x-0 mt-6">
                  <h3 className="inline-block text-2xl text-neutral-700">
                    {project.title}
                  </h3>
                </div>
              </div>
              <p className="text-gray-600 lg:text-gray-400 lg:group-hover:text-gray-700 transition-all duration-500 ease-out">
                {project.description}
              </p>
              <p className="text-gray-600 lg:text-gray-400 lg:group-hover:text-gray-700 transition-all duration-500 ease-out text-xs">
                {`Conducted in ${project.page.date}`}
              </p>
            </div>
          </div>
        </RevealEqualInView>
      </Link>
    </li>
  );
};
