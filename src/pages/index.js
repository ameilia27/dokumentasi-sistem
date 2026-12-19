import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const documentationSections = [
  {
    title: 'UI/UX',
    description:
      'Dokumentasi perancangan antarmuka, flowchart, wireframe, mockup, dan desain sistem.',
    link: '/docs/category/uiux',
  },
  {
    title: 'Frontend',
    description:
      'Dokumentasi struktur proyek, komponen React, halaman, dan implementasi antarmuka.',
    link: '/docs/category/frontend',
  },
  {
    title: 'Backend',
    description:
      'Dokumentasi arsitektur backend, API, autentikasi, dan pengolahan data.',
    link: '/docs/category/backend',
  },
  {
    title: 'Database',
    description:
      'Dokumentasi struktur database PostgreSQL dan koneksi dengan backend.',
    link: '/docs/category/database',
  },
  {
    title: 'Testing',
    description:
      'Dokumentasi proses pengujian dan hasil pengujian sistem.',
    link: '/docs/category/testing',
  },
  {
    title: 'DevOps',
    description:
      'Dokumentasi pengelolaan repository, Git, GitHub, dan proses pengembangan.',
    link: '/docs/category/devops',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>

        <p className="hero__subtitle">
          {siteConfig.tagline}
        </p>


        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Lihat Dokumentasi
          </Link>
        </div>
      </div>
    </header>
  );
}

function AboutSection() {
  return (
    <section className="container margin-vert--xl">
      <div className="text--center">
        <Heading as="h2">Tentang SATUASA</Heading>
        <p>
          SATUASA merupakan Sistem Informasi Data Organisasi Mahasiswa
          yang dikembangkan untuk mendukung pengelolaan informasi dan
          data organisasi mahasiswa. Dokumentasi ini menjelaskan proses
          perancangan, implementasi, serta pengelolaan sistem.
        </p>
      </div>
    </section>
  );
}

function TechnologySection() {
  const technologies = [
    'React',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'Git & GitHub',
    'Docusaurus',
  ];

  return (
    <section className="container margin-vert--lg">
      <div className="text--center">
        <Heading as="h2">Teknologi yang Digunakan</Heading>
        <p>Teknologi pendukung dalam pengembangan dan dokumentasi SATUASA.</p>
      </div>

      <div className="row">
        {technologies.map((technology) => (
          <div className="col col--4 margin-bottom--md" key={technology}>
            <div className="card">
              <div className="card__body text--center">
                <strong>{technology}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DocumentationSection() {
  return (
    <section className="container margin-vert--xl">
      <div className="text--center margin-bottom--lg">
        <Heading as="h2">Dokumentasi Teknis</Heading>
        <p>
          Pelajari setiap bagian dokumentasi pengembangan sistem SATUASA.
        </p>
      </div>

      <div className="row">
        {documentationSections.map((section) => (
          <div className="col col--4 margin-bottom--lg" key={section.title}>
            <div className="card">
              <div className="card__body">
                <Heading as="h3">{section.title}</Heading>
                <p>{section.description}</p>
              </div>
              <div className="card__footer">
                <Link className="button button--primary button--block" to={section.link}>
                  Lihat Dokumentasi
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="Beranda"
      description="Dokumentasi teknis Sistem Informasi Data Organisasi Mahasiswa SATUASA">
      <HomepageHeader />
      <main>
        <AboutSection />
        <TechnologySection />
        <DocumentationSection />
      </main>
    </Layout>
  );
}