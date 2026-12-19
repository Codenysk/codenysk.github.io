import React from "react";
import { email, profiles } from "../data/profile.js";

export function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      width="24"
      height="24"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path
        d="M4 28 27 5M5 5H27V27"
        stroke="currentColor"
        strokeWidth="2.8"
        fill="none"
      />
    </svg>
  );
}
export function Spark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d="M20 0v40"
          stroke="currentColor"
          strokeWidth="5"
          transform={"rotate(" + 30 * i + " 20 20)"}
        />
      ))}
    </svg>
  );
}
function Navigation({ id }) {
  return (
    <nav id={id} aria-label="Main">
      {["Index", "Work", "Experience", "About"].map((name) => (
        <a key={name} href={"/#" + name.toLowerCase()}>
          {name}
        </a>
      ))}
    </nav>
  );
}
export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <a className="brand" href="/" aria-label="SJ — Sukharanjan Jana home">
            SJ
            <Spark />
          </a>
          <Navigation id="desktop-links" />
          <details className="menu">
            <summary id="toggle">Menu</summary>
            <Navigation id="links" />
          </details>
          <a className="pill" href="/#contact">
            Let’s talk <Arrow />
          </a>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="label">04 / Contact</div>
        <h2>
          <a href={"mailto:" + email}>
            Let’s talk <Arrow />
          </a>
        </h2>
        <a className="email" href={"mailto:" + email}>
          {email}
        </a>
        <div className="foot">
          {Object.entries(profiles).map(([k, v]) => (
            <a key={k} href={v}>
              {k} <Arrow />
            </a>
          ))}
          <a href="/resume/">
            Résumé <Arrow />
          </a>
          <a href="#top">
            Back to top <Arrow angle={-45} />
          </a>
        </div>
      </div>
    </footer>
  );
}
export function Photo({ media: [name, alt], eager = false }) {
  const portrait = name === "portrait",
    w = portrait ? 1086 : 1440;
  const path = "/images/" + name + "-";
  return (
    <img
      src={path + w + ".webp"}
      srcSet={[600, 780, w]
        .map((size) => path + size + ".webp " + size + "w")
        .join(", ")}
      sizes={
        portrait
          ? "(max-width: 700px) 90vw, 35vw"
          : "(max-width: 700px) 82vw, 67vw"
      }
      loading={eager ? "eager" : "lazy"}
      {...(eager ? { fetchpriority: "high" } : {})}
      alt={alt}
      width={w}
      height={portrait ? 1448 : ["store", "product"].includes(name) ? 717 : 720}
    />
  );
}
