import React from "react";
import { Link } from "react-router-dom";

import Section from "../../components/common/Section";
import {
  RevealStaggeredInView,
  RevealEqualInView,
} from "../../components/common/Reveal";
import { projects } from "../../data/projects";

export const CreativeCatalogue = () => {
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
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-28 gap-y-14">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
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
                {project.page.date}
              </p>
            </div>
          </div>
        </RevealEqualInView>
      </Link>
    </li>
  );
};
