import alrikCockpitData from "./catalogue/AlrikCockpit.json";
import alrikDriveData from "./catalogue/AlrikDrive.json";
import proventoData from "./catalogue/Provento.json";
import stormerData from "./catalogue/Stormer.json";
import timeLogData from "./catalogue/Timelog.json";
import twicemeData from "./catalogue/Twiceme.json";
import wpAppenData from "./catalogue/WPAppen.json";
import wpTechData from "./catalogue/WPTech.json";

import alrikCockpitCover from "../assets/images/project_images/alrik_cockpit.jpg";
import alrikDriveCover from "../assets/images/project_images/alrik-drive.jpeg";
import proventoCover from "../assets/images/project_images/provento/provento_imagery_2.jpeg";
import stormerCover from "../assets/images/project_images/stormer/stormer_mockup.jpeg";
import timeLogCover from "../assets/images/project_images/time_logger.jpeg";
import twicemeCover from "../assets/images/project_images/twiceme/twiceme_2.jpeg";
import wpAppenCover from "../assets/images/project_images/wp_appen.jpeg";
import wpTechCover from "../assets/images/project_images/wp_tech.jpeg";

const createProject = (id, path, role, { page }, options) => ({
  id,
  path,
  title: page.title,
  description: page.desc,
  role,
  heroDescription: page.desc,
  page,
  ...options,
});

export const projects = [
  createProject(
    "alrik-cockpit",
    "/alrik-cockpit",
    "Design Engineer",
    alrikCockpitData,
    {
      cover: alrikCockpitCover,
      coverAlt: "Alrik Cockpit logistics planning interface",
      presentationSections: ["mockups"],
      relatedProjectIds: ["wp_appen", "alrik-drive"],
      featured: true,
      markAsRelevant: true,
    },
  ),
  createProject(
    "alrik-drive",
    "/alrik-drive",
    "Design Engineer",
    alrikDriveData,
    {
      cover: alrikDriveCover,
      coverAlt: "Alrik Drive mobile application",
      presentationSections: ["typography", "colors", "mockups"],
      relatedProjectIds: ["wp_appen", "alrik-cockpit"],
      featured: true,
      markAsRelevant: true,
    },
  ),
  createProject("provento", "/provento", "Company Branding", proventoData, {
    cover: proventoCover,
    coverAlt: "Provento brand imagery",
    heroDescription: proventoData.page.overview,
    presentationSections: ["logo", "typography", "colors", "mockups"],
    relatedProjectIds: ["alrik-drive", "alrik-cockpit"],
    showResearch: false,
    featured: true,
  }),
  createProject("wp_appen", "/wp_appen", "Product Designer", wpAppenData, {
    cover: wpAppenCover,
    coverAlt: "WP Appen mobile application",
    presentationSections: ["typography", "colors", "mockups"],
    relatedProjectIds: ["alrik-drive", "provento"],
    featured: true,
  }),
  createProject("time_log", "/time_log", "Product Designer", timeLogData, {
    cover: timeLogCover,
    coverAlt: "Time logging application",
    presentationSections: ["typography", "colors", "mockups"],
    relatedProjectIds: ["alrik-drive", "alrik-cockpit"],
    featured: true,
  }),
  createProject("wp_tech", "/wp_tech", "Company Branding", wpTechData, {
    cover: wpTechCover,
    coverAlt: "WP Tech visual identity",
    presentationSections: ["logo", "typography", "colors", "mockups"],
    relatedProjectIds: ["alrik-drive", "alrik-cockpit"],
    showResearch: false,
    featured: true,
  }),
  createProject("twiceme", "/twiceme", "Product Designer", twicemeData, {
    cover: twicemeCover,
    coverAlt: "Twiceme personal safety application",
    presentationSections: ["mockups"],
    relatedProjectIds: ["alrik-cockpit", "alrik-drive"],
    showResearch: false,
    featured: true,
  }),
  createProject("stormer", "/stormer", "Personal Project", stormerData, {
    cover: stormerCover,
    coverAlt: "Stormer application mockup",
    presentationSections: ["logo", "colors", "mockups", "typography"],
    relatedProjectIds: ["alrik-drive", "alrik-cockpit"],
    featured: true,
  }),
];

export const projectsById = Object.fromEntries(
  projects.map((project) => [project.id, project]),
);
