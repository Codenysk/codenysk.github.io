import React from "react";
import {
  roles,
  education,
  credentials,
  skills,
  email,
  profiles,
} from "../data/profile.js";
import { projects } from "../data/projects.js";
import { Arrow } from "./Shared.jsx";
export function Resume() {
  return (
    <article className="wrap pad cv">
      <a className="pill" download href="/Sukharanjan-Jana.pdf">
        Download PDF <Arrow angle={135} />
      </a>
      <h1>Sukharanjan Jana</h1>
      <strong>Software Developer · India</strong>
      <p>
        <a href={"mailto:" + email}>{email}</a> ·{" "}
        <a href={profiles.GitHub}>github.com/Codenysk</a>
      </p>
      <h2>Experience</h2>
      {roles.map(([name, title, date, body]) => (
        <div key={name}>
          <strong>
            {name} — {title} · {date}
          </strong>
          <p>{body}</p>
        </div>
      ))}
      <h2>Selected projects</h2>
      {projects.map((p) => (
        <p key={p.slug}>
          <strong>
            <a href={"https://github.com/" + p.repo}>{p.name}</a>
          </strong>{" "}
          · {p.summary} {p.stack}
        </p>
      ))}
      <h2>Engineering skills</h2>
      {skills.map(([title, items]) => (
        <div key={title}>
          <strong>{title}</strong> · {items}
        </div>
      ))}
      <h2>Education &amp; certifications</h2>
      <p>{education}</p>
      {credentials.map((c) => (
        <div key={c}>{c}</div>
      ))}
    </article>
  );
}
