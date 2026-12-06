// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'tile57 OpenCPN plugin',
  tagline: '⚓ S-57/S-101 vector charts in OpenCPN, drawn on the GPU by the tile57 engine.',

  url: 'https://beetlebugorg.github.io',
  baseUrl: '/tile57-opencpn-plugin/',

  organizationName: 'beetlebugorg',
  projectName: 'tile57-opencpn-plugin',

  // The beetlebug site kit (static/kit/, from beetlebug.org/kit/ by its
  // sync.sh): the header rules and the theme button. The header itself is
  // src/theme/Navbar/.
  stylesheets: [{href: '/tile57-opencpn-plugin/kit/bb.css'}],
  scripts: [{src: '/tile57-opencpn-plugin/kit/bb.js', defer: true}],

  headTags: [
    // bb-head.html of the kit: the theme choice before the first paint.
    {tagName: 'script', attributes: {}, innerHTML: 'try{var t=localStorage.getItem("beetlebug-theme");if(t=="light"||t=="dark")document.documentElement.dataset.theme=t}catch(e){}'},
    // Docusaurus reads its own key "theme" before the first paint. It
    // takes the choice of the kit, which may come from another site.
    {
      tagName: 'script',
      attributes: {},
      innerHTML:
        'try{var t=localStorage.getItem("beetlebug-theme");if(t=="light"||t=="dark")localStorage.setItem("theme",t);else localStorage.removeItem("theme")}catch(e){}',
    },
  ],

  clientModules: ['./src/clientModules/bb-theme.js'],

  onBrokenLinks: 'warn',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/beetlebugorg/tile57-opencpn-plugin/tree/main/docs/',
        },
        blog: false,
        theme: {
          customCss: ['./src/css/custom.css', './src/css/bb-site.css'],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/hero.png',
      // Auto follows the system. The kit theme button sets the choice.
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'tile57 OpenCPN plugin',
        items: [
          {
            href: 'https://github.com/beetlebugorg/tile57',
            label: 'tile57 engine',
            position: 'right',
          },
          {
            href: 'https://github.com/beetlebugorg/tile57-opencpn-plugin',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {label: 'Introduction', to: '/'},
              {label: 'Building', to: '/building'},
              {label: 'Getting Started', to: '/getting-started'},
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/beetlebugorg/tile57-opencpn-plugin',
              },
              {
                label: 'tile57 (the chart engine)',
                href: 'https://github.com/beetlebugorg/tile57',
              },
              {
                label: 'OpenCPN',
                href: 'https://opencpn.org',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Jeremy Collins.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json', 'cpp', 'cmake'],
      },
    }),
};

export default config;
