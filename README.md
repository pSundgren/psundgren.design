# psundgren.design

Personal portfolio built with React.

## Development

- `npm start` starts the local development server.
- `npm test` runs the test suite.
- `npm run build` creates the production build.

## Project catalogue

Project content lives in `src/data/catalogue/`, with each JSON file containing
the page content. `src/data/projects.js` is the catalogue registry: it defines
each project's route, card role and image, presentation sections, featured
status, and related projects. Routes and project pages are generated from that
registry and share `CatalogueProject`.

To add a project, copy `src/data/catalogue/template.json`, fill in its page
content, and add its route and presentation settings to `src/data/projects.js`.
Use an existing project entry as a guide for the settings and available
presentation sections.
