import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "aanthonymax",
  description:
    "I'm Anthony Max, an independent web developer and open-source creator building useful things for the web.",
}

const projects = [
  {
    name: "HMPL",
    href: "https://github.com/hmpl-language/hmpl",
    description:
      "A lightweight server-oriented template language for building dynamic interfaces with HTML and JavaScript.",
  },
  {
    name: "EmbedCatalog",
    href: "https://github.com/embedcatalog/embedcatalog",
    description:
      "A catalog of services, open source libraries, and tools to help developers decorate their projects with embeds.",
  },
  {
    name: "Cample.js",
    href: "https://github.com/Camplejs/Cample.js",
    description:
      "A fast JavaScript framework without a virtual DOM that I contributed to in the past.",
  },
]

export default function Page() {
  return (
    <main className="personal-container page-content">
      <div className="breadcrumb">Home</div>
      <section className="introduction" id="about">
        <div>
          <h1>Hello, I&apos;m Anthony Max.</h1>
          <p className="lead">SE • TW • Fetch API enjoyer</p>
          <p>
            I&apos;ve been doing web development for about seven+ years. During
            this time, I&apos;ve worked on a large number of projects both
            outsourced and in companies. I develop open source projects that I
            hope will help you.
          </p>
          <p>
            You can find my work on{" "}
            <a href="https://github.com/aanthonymax">GitHub</a> or read about{" "}
            <Link href="/collaborations">working together</Link>.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="profile-photo"
          src="https://avatars.githubusercontent.com/u/187073540?v=4"
          alt="Anthony Max's GitHub avatar"
          width="140"
          height="140"
        />
      </section>

      <section className="content-section" id="projects">
        <h2>Projects</h2>
        <p>Some of the projects I&apos;ve worked on:</p>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.name}>
              <a href={project.href}>{project.name}</a> <span>—</span>{" "}
              {project.description}
            </li>
          ))}
        </ul>
        <p>
          <a href="https://github.com/aanthonymax?tab=repositories">
            More projects on GitHub
          </a>
        </p>
      </section>

      <section className="content-section">
        <h2>Let&apos;s work together</h2>
        <p>
          I collaborate with people building useful things for the web. Learn
          more about <Link href="/collaborations">collaborations</Link> or{" "}
          <a href="mailto:aanthonymaxgithub@gmail.com">send me an email</a>.
        </p>
      </section>
    </main>
  )
}
