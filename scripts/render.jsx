import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdir, writeFile, cp, rm } from "node:fs/promises";
import { loadEnv } from "vite";
import { Header, Footer } from "../src/components/Shared.jsx";
import { Home } from "../src/components/Home.jsx";
import { Project } from "../src/components/Work.jsx";
import { Resume } from "../src/components/Resume.jsx";
import { profiles } from "../src/data/profile.js";
import { projects } from "../src/data/projects.js";

const origin = (
  process.env.SITE_URL ||
  loadEnv("production", process.cwd(), "SITE_").SITE_URL ||
  ""
).replace(/\/$/, "");
if (
  origin &&
  (!origin.startsWith("https://") || new URL(origin).origin !== origin)
)
  throw Error("SITE_URL must be an HTTPS origin");
const name = "Sukharanjan Jana";
const person = {
  "@type": "Person",
  name,
  jobTitle: "Software Developer",
  sameAs: Object.values(profiles),
};
const pages = [
  {
    path: "/",
    title: name + " — Software Developer",
    description:
      "Mobile applications, web products and backend services by Sukharanjan Jana. Explore Scan & Dine, healthcare scheduling and enterprise mobile work.",
    content: <Home />,
  },
  {
    path: "/resume/",
    title: "Résumé — " + name,
    description:
      "Experience at Cognizant, mobile and startup projects, technical skills and education. View or download the résumé of Sukharanjan Jana.",
    content: <Resume />,
  },
  ...projects.map((project) => ({
    path: "/work/" + project.slug + "/",
    title: project.name + " — " + name,
    description: project.summary,
    content: <Project project={project} />,
    project,
  })),
  {
    path: "/404.html",
    title: "Page not found — " + name,
    description: "The requested page could not be found.",
    missing: true,
    content: (
      <section className="wrap pad">
        <h1>404</h1>
        <p>This page doesn’t exist.</p>
        <a className="line" href="/">
          Return to the index
        </a>
      </section>
    ),
  },
];
function Document({ page }) {
  const { title, description, path, content, project, missing } = page;
  const url = origin && !missing ? origin + path : undefined;
  const schema = project
    ? {
        "@type": "CreativeWork",
        name: project.name,
        description,
        contributor: person,
        url,
      }
    : { "@type": "WebSite", name, author: person, url: origin || undefined };
  return (
    <html lang="en" id="top">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        {missing && <meta name="robots" content="noindex" />}
        {url && (
          <>
            <link rel="canonical" href={url} />
            <meta property="og:url" content={url} />
          </>
        )}
        <meta property="og:title" content={title} />
        <meta property="og:type" content={project ? "article" : "website"} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={origin + "/cover.jpg"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          property="og:image:alt"
          content="Sukharanjan Jana — Software Developer"
        />
        <link rel="icon" href="/icon.svg" />
        <link rel="stylesheet" href="/styles/site.css" />
        {!missing && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                ...schema,
              }).replaceAll("<", "\\u003c"),
            }}
          />
        )}
        <script type="module" src="/main.js"></script>
      </head>
      <body>
        <Header />
        <main id="main">{content}</main>
        <Footer />
      </body>
    </html>
  );
}

const root = ".site";
await rm(root, { recursive: true, force: true });
await cp("static", root + "/public", { recursive: true });
await cp("src/styles", root + "/styles", { recursive: true });
await cp("src/main.js", root + "/main.js");
for (const page of pages) {
  const target = root + page.path + (page.missing ? "" : "index.html");
  await mkdir(target.slice(0, target.lastIndexOf("/")), { recursive: true });
  await writeFile(
    target,
    "<!doctype html>" + renderToStaticMarkup(<Document page={page} />),
  );
}
await writeFile(
  root + "/public/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
);
if (origin)
  await writeFile(
    root + "/public/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      pages
        .filter((p) => !p.missing)
        .map((p) => "<url><loc>" + origin + p.path + "</loc></url>")
        .join("") +
      "</urlset>",
  );
