import React from "react";
import { Arrow, Photo, Spark } from "./Shared.jsx";
import { roles, skills, education, credentials } from "../data/profile.js";
import { Work } from "./Work.jsx";

function Seal() {
  return (
    <a
      className="seal"
      href="#work"
      aria-label="Scroll to explore • Selected work •"
    >
      <svg aria-hidden="true" viewBox="0 0 120 120">
        <defs>
          <path id="ring" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" />
        </defs>
        <text>
          <textPath href="#ring" textLength="269">
            SCROLL TO EXPLORE • SELECTED WORK •{" "}
          </textPath>
        </text>
      </svg>
      <Arrow angle={135} />
    </a>
  );
}
function Orbit() {
  return (
    <svg className="orbit" aria-hidden="true" viewBox="-100 -76 200 152">
      <g
        transform="rotate(-26)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <ellipse
            key={i}
            cx={(i - 6) * 8.5}
            rx={36 + 6 * Math.sin((i * Math.PI) / 12)}
            ry={49}
            transform={"rotate(" + (i - 6) * 3 + " " + (i - 6) * 8.5 + " 0)"}
          />
        ))}
      </g>
    </svg>
  );
}
function Hero() {
  return (
    <section id="index" className="wrap cover">
      <div className="lead">
        <div className="label job">
          <i />
          Software developer
        </div>
        <h1>
          <span>
            <span className="nickname">Sukh</span>aranjan
          </span>{" "}
          <span>
            Jana <Orbit />
          </span>
        </h1>
      </div>
      <div className="portrait">
        <div className="frame">
          <Photo
            eager
            media={["portrait", "Sukharanjan Jana in a dark jacket"]}
          />
        </div>
        <Seal />
      </div>
      <div className="intro">
        <p>I build mobile apps, web interfaces and the services behind them.</p>
        <div className="actions">
          <a className="pill" href="#work">
            Selected work <Arrow angle={90} />
          </a>
          <a className="line" href="/resume/">
            Résumé <Arrow />
          </a>
        </div>
      </div>
      <div className="folio label">
        <span>Based in India</span>
        <span>Mobile &nbsp; / &nbsp; Web &nbsp; / &nbsp; Systems</span>
        <span>Portfolio &nbsp; © 2026</span>
      </div>
    </section>
  );
}
function Experience() {
  return (
    <section id="experience" className="wrap pad">
      <div className="label">02 / Current roles &amp; projects</div>
      <h2>Experience</h2>
      {roles.map(([name, title, date, copy]) => (
        <article className="role" key={name}>
          <span className="label">{date}</span>
          <h3>{name}</h3>
          <div>
            <strong>{title}</strong>
            <p>{copy}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
function About() {
  return (
    <section id="about" className="pad bio">
      <div className="wrap split">
        <div>
          <div className="label">03 / About me</div>
          <h2>
            Beyond
            <br />
            the screen<span>.</span>
          </h2>
          <Spark />
        </div>
        <div>
          <p className="statement">
            I started with data and web apps. Today I follow a tap on a phone
            all the way to the database.
          </p>
          <p>
            One of my early projects used Python to predict crop yields.
            Preparing that dataset taught me to ask what each record represents.
            I still ask that question when I’m designing software.
          </p>
          <p>
            The idea for <a href="/work/scan-and-dine/">Scan&amp;Dine</a> came
            from a familiar moment. The waiter comes back, and we still need
            five more minutes to decide. I’m building a way for guests to order
            from their table when they’re ready and for staff to see where each
            dish needs to go.
          </p>
          <p>
            After graduating from KIIT in 2025, I trained in Java full-stack
            development at Cognizant. I now work across enterprise mobile
            applications and startup product development.
          </p>
          <h3>Capabilities</h3>
          {skills.map(([title, items]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{items}</p>
            </details>
          ))}
          <h3>Education</h3>
          <p>{education}</p>
          <details>
            <summary>Certifications</summary>
            {credentials.map((c) => (
              <p key={c}>{c}</p>
            ))}
          </details>
          <a className="line" href="/resume/">
            View résumé <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <About />
    </>
  );
}
