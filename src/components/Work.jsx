import React from "react";
import { featured, archive } from "../data/projects.js";
import { Photo, Arrow } from "./Shared.jsx";

function Schedule() {
  return (
    <svg className="calendar" viewBox="0 0 540 310" aria-hidden="true">
      <rect width="540" height="310" fill="#f6f5ec" />
      <path d="M24 38h40M44 18v40" stroke="#254edc" strokeWidth="13" />
      <text x="94" y="49" fontSize="34" fontWeight="800" fill="#142459">
        Appointments
      </text>
      <path
        stroke="#babed0"
        d="M0 80H540 M0 138H540 M0 196H540 M0 254H540 M108 80V310 M216 80V310 M324 80V310 M432 80V310"
      />
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <rect
          key={n}
          x={[8, 116, 116, 224, 332, 440][n]}
          y={[88, 146, 262, 204, 88, 146][n]}
          width="92"
          height={n === 3 ? 96 : 41}
          rx="6"
          fill={
            ["#254edc", "#bdcaff", "#254edc", "#254edc", "#c3fa38", "#bdcaff"][
              n
            ]
          }
        />
      ))}
      <path
        d="M365 108l9 9 17-18"
        stroke="#142459"
        fill="none"
        strokeWidth="4"
      />
    </svg>
  );
}
function Media({ project, eager }) {
  return (
    <div className={"media " + project.slug}>
      {project.media ? (
        <Photo media={project.media} eager={eager} />
      ) : (
        <Schedule />
      )}
    </div>
  );
}
export function Work() {
  return (
    <section id="work" className="pad ink">
      <div className="wrap">
        <div className="label">01 / Project index</div>
        <h2>Selected work</h2>
        {featured.map((p, i) => (
          <a href={"/work/" + p.slug + "/"} key={p.slug} className="feature">
            <Media project={p} />
            <div>
              <div className="label">
                0{i + 1} / {p.category}
                {p.video && " / " + p.status}
              </div>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div className="line">
                {p.video ? "Watch intro & read case study" : "Read case study"}{" "}
                <Arrow />
              </div>
            </div>
          </a>
        ))}
        <h3>More projects</h3>
        {archive.map(([name, desc, stack, slug]) => (
          <a
            className="archive"
            key={slug}
            href={
              slug.startsWith("/") ? slug : "https://github.com/Sukh767/" + slug
            }
          >
            <strong>{name}</strong>
            <span>{desc}</span>
            <span className="label">{stack}</span>
            <Arrow />
          </a>
        ))}
      </div>
    </section>
  );
}
function ScreenTour({ screens }) {
  return (
    <fieldset className="tour">
      <legend>Product screens</legend>
      <div className="screens">
        {screens.map(([image, title, description], index) => (
          <React.Fragment key={image}>
            <label>
              <input type="radio" name="screen" defaultChecked={index === 0} />
              <span className="label">0{index + 1}</span> {title}
            </label>
            <figure>
              <a
                href={"/images/" + image + "-1440.webp"}
                aria-label={"Enlarge " + title}
              >
                <Photo media={[image, title + " screen"]} />
              </a>
              <figcaption>{description}</figcaption>
            </figure>
          </React.Fragment>
        ))}
      </div>
    </fieldset>
  );
}
export function Project({ project: p }) {
  const next = featured[(featured.indexOf(p) + 1) % featured.length];
  return (
    <article className="wrap pad study">
      <a className="line" href="/#work">
        <Arrow angle={225} /> All work
      </a>
      <h1>{p.name}</h1>
      <p className="statement">{p.summary}</p>
      <div className="facts label">
        <span>
          {p.category} / {p.status}
        </span>
        <span>{p.stack}</span>
      </div>
      {p.video ? (
        <figure className="demo">
          <video
            controls
            playsInline
            preload="none"
            width="1440"
            height="720"
            src={p.video.src}
            poster={"/images/" + p.media[0] + "-1440.webp"}
            aria-label={p.name + " introduction"}
            aria-describedby="tour-caption"
          >
            <a href={p.video.src}>Download the introduction</a>
          </video>
          <figcaption id="tour-caption">
            <span className="label">
              Intro film / {p.video.duration} / Silent
            </span>
            {p.video.caption}
          </figcaption>
        </figure>
      ) : (
        <Media project={p} eager />
      )}
      <div className="split pad">
        <aside>
          <h2>{p.flowTitle}</h2>
          <ol className="flow">
            {p.flow.map((item, i) => (
              <li key={item}>
                {p.steps ? (
                  <details name="journey">
                    <summary>{item}</summary>
                    <p>{p.steps[i]}</p>
                  </details>
                ) : (
                  item
                )}
              </li>
            ))}
          </ol>
          <a className="line" href={"https://github.com/" + p.repo}>
            View on GitHub <Arrow />
          </a>
        </aside>
        <div>
          {p.notes.map(([title, body], i) => (
            <React.Fragment key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
              {i === 1 && p.detail && (
                <figure>
                  <Photo media={p.detail} />
                  <figcaption>{p.caption}</figcaption>
                </figure>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      {p.screens && <ScreenTour screens={p.screens} />}
      <a className="line" href={"/work/" + next.slug + "/"}>
        Next project — {next.name} <Arrow />
      </a>
    </article>
  );
}
