import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Raúl Backend Developer',
  tagline: 'Doc Raul',
  favicon: 'img/nest.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://backend-proyects.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'backend-proyects', // Usually your GitHub org/user name.
  projectName: 'App-Documentation', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },
  //configuracion del plugin de tailwindcss
  plugins: [
    async function myPlugin(context, options) {
      return {
        name: "docusaurus-tailwindcss",
        configurePostCss(postcssOptions) {
          postcssOptions.plugins.push(require("tailwindcss"));
          postcssOptions.plugins.push(require("autoprefixer"));
          return postcssOptions
        }
      }
    }
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        // blog: {
        //   showReadingTime: true,
        //   feedOptions: {
        //     type: ['rss', 'atom'],
        //     xslt: true,
        //   },
        //   // Useful options to enforce blogging best practices
        //   onInlineTags: 'warn',
        //   onInlineAuthors: 'warn',
        //   onUntruncatedBlogPosts: 'warn',
        // },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Dev Raul',
      logo: {
        alt: 'Logo super duper especial',
        src: 'img/earphone-svgrepo-com.svg',
        width: 35
      },
      items: [
        // {
        //   type: 'docSidebar',
        //   sidebarId: 'tutorialSidebar',
        //   position: 'left',
        //   label: 'Inicio',
        // },
        { href: '/#hero', label: 'Inicio', position: 'left' },
        { href: '/#about', label: 'Sobre mi', position: 'left' },
        { href: '/#documentation', label: 'Proyectos', position: 'left' },
        {
          href: 'https://github.com/Rulo77',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://www.linkedin.com/in/gomezraulcoder/',
          label: 'Linkedin',
          position: 'right',
        },
      ],
    },
    //footer: {
      // style: 'dark',
      // links: [
      //   {
      //     className: 'clase-p',
      //     items: [
      //       {
      //         label: 'LinkedIn',
      //         to: '/',
      //       },
      //     ],
      //   },
      //   {
      //     items: [
      //       {
      //         label: 'Github',
      //         to: '/',
      //       },
      //     ],
      //   },
      //   {
      //     items: [
      //       {
      //         label: 'YouTube',
      //         to: '/',
      //       },
      //     ],
      //   },
      // ],
    //},
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      defaultLanguage: 'es'
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
