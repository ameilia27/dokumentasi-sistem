// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sistem Informasi Data Organisasi Mahasiswa',
  tagline: 'Dokumentasi Teknis Pengembangan Sistem SATUASA',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://ameilia27.githb.io',
  baseUrl: '/dokumentasi-sistem/',

  organizationName: 'ameilia27',
  projectName: 'dokumentasi-sistem',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/ameilia27/dokumentasi-sistem/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },

    navbar: {
      title: 'Dokumentasi SATUASA',
      logo: {
        alt: 'Logo Dokumentasi',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/',
          label: 'Beranda',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Dokumentasi',
        },
        {
          href: 'https://github.com/ameilia27/dokumentasi-sistem',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'light',
      links: [
        {
          title: 'Dokumentasi',
          items: [
            {
              label: 'Panduan Proyek',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Bagian Dokumentasi',
          items: [
            {
              label: 'UI/UX',
              to: '/docs/category/uiux',
            },
            {
              label: 'Frontend',
              to: '/docs/category/frontend',
            },
            {
              label: 'Backend',
              to: '/docs/category/backend',
            },
            {
              label: 'Database',
              to: '/docs/category/database',
            },
          ],
        },
        {
          title: 'Lainnya',
          items: [
            {
              label: 'Testing',
              to: '/docs/category/testing',
            },
            {
              label: 'DevOps',
              to: '/docs/category/devops',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/ameilia27/dokumentasi-sistem',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Dokumentasi Sistem Informasi Data Organisasi Mahasiswa.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;