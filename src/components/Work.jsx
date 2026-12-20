import React from "react";
import { featured, archive } from "../data/projects.js";
import { Photo, Arrow } from "./Shared.jsx";

function Schedule({ change: [, from, to] }) {
  return (
    <div className="calendar" aria-hidden="true">
      <div className="calendar-title">
        <svg viewBox="0 0 40 40" width="40" height="40">
          <path d="M0 20h40M20 0v40" stroke="#254edc" strokeWidth="13" />
        </svg>
        Morning schedule
      </div>
      <div>
        <time>09:00</time> Booked
      </div>
      <div>
        <time>09:30</time> Available
      </div>
      <div className="selected-time">
        <time>10:00</time>
        <span>
          {from} → <strong>{to}</strong>
        </span>
      </div>
      <div>
        <time>10:30</time> Unavailable
      </div>
      <div>
        <time>11:00</time> Available
      </div>
    </div>
  );
}
function SlotDemo({ changes }) {
  return (
    <div className="slot-demo" role="radiogroup" aria-labelledby="slot-heading">
      <div id="slot-heading">Explore the 10:00 slot</div>
      {changes.map((change, i) => {
        const [action, from, to] = change;
        return (
          <React.Fragment key={action}>
            <label>
              <input
                type="radio"
                name="slot"
                defaultChecked={i === 0}
                aria-label={action + ", " + from + " to " + to}
              />
              {action}
            </label>
            <Schedule change={change} />
          </React.Fragment>
        );
      })}
    </div>
  );
}
function Media({ project, eager }) {
  return (
    <div className={"media " + project.slug}>
      {project.media ? (
        <Photo media={project.media} eager={eager} />
      ) : (
        <Schedule change={project.slotChanges[0]} />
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
      ) : p.slotChanges ? (
        <SlotDemo changes={p.slotChanges} />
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
