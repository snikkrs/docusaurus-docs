// @ts-check
import { themes as prismThemes } from "prism-react-renderer";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Docs-as-Code",
  tagline: "Using Docusaurus framework for building and deployment.",
  favicon: "img/favicon.svg",

  future: {
    v4: true,
  },

  url: "https://snikkrs.github.io",
  baseUrl: "/docusaurus-docs/",

  organizationName: "snikkrs",
  projectName: "docusaurus-docs",

  onBrokenLinks: "throw",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.js",

          // Versioning configuration
          // The latest released version (first entry in versions.json) is the
          // default at /docs/. Unreleased docs are served at /docs/next/.
          versions: {
            current: {
              label: "Unreleased 🚧",
            },
            "0.3.0": {
              label: "v0.3.0",
            },
            "0.2.0": {
              label: "v0.2.0",
            },
            "0.1.0": {
              label: "v0.1.0",
            },
          },

          editUrl: "https://github.com/snikkrs/docusaurus-docs/tree/main/",
        },

        // Disable blog unless you explicitly want it
        blog: false,

        theme: {
          customCss: "./src/css/custom.css",
        },
      },
    ],
  ],

  plugins: [
    [
      // Release Notes: a separate docs section at /release-notes/.
      // Not versioned, so every docs version shows the same, current notes.
      "@docusaurus/plugin-content-docs",
      {
        id: "release-notes",
        path: "release-notes",
        routeBasePath: "release-notes",
        sidebarPath: "./sidebarsReleaseNotes.js",
        editUrl: "https://github.com/snikkrs/docusaurus-docs/tree/main/",
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: "Home",
      items: [
        {
          // Plain link, not a docSidebar item: a docSidebar item follows the
          // version being browsed or last picked in the dropdown. /docs/
          // always serves the latest released version.
          to: "/docs/",
          activeBasePath: "docs",
          position: "left",
          label: "Docs",
        },
        {
          // Not versioned: the same glossary for every docs version
          to: "/glossary",
          position: "left",
          label: "Glossary",
        },
        {
          to: "/release-notes/",
          activeBasePath: "release-notes",
          position: "right",
          label: "Release Notes",
        },
        {
          type: "docsVersionDropdown",
          position: "right",
        },
        {
          href: "https://github.com/snikkrs/docusaurus-docs",
          label: "GitHub",
          position: "right",
        },
      ],
    },

    footer: {
      style: "dark",
      copyright: `© ${new Date().getFullYear()} snikkrs. Built with love.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
