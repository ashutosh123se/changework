"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { HOME_DATA } from "@/data/home";
import { WHATSAPP_GROUP_URL } from "@/data/navigation";

export function HomeLanding() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const els = root.querySelectorAll<HTMLElement>(".cw-rev");
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      els.forEach((el) => {
        if (el.classList.contains("is-vis")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 1.1) {
          el.classList.add("is-vis");
        }
      });
    };

    revealVisible();

    let obs: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-vis");
              obs?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: "100px 0px" }
      );
      els.forEach((el) => obs?.observe(el));
    } else {
      els.forEach((el) => el.classList.add("is-vis"));
    }

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible, { passive: true });
    window.addEventListener("hashchange", revealVisible, { passive: true });

    return () => {
      obs?.disconnect();
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("resize", revealVisible);
      window.removeEventListener("hashchange", revealVisible);
    };
  }, []);

  const {
    hero,
    credentials,
    about,
    endorsement,
    impact,
    services,
    club,
    testimonials,
    programs,
    finalCta,
  } = HOME_DATA;

  return (
    <div ref={rootRef} className="cw">
      {/* 1. HERO */}
      <section className="cw-hero">
        <div className="cw-wrap">
          <div className="cw-hero-grid">
            <div className="cw-hero-content">
              <div className="cw-eyebrow">{hero.eyebrow}</div>
              <h1>{hero.title}</h1>
              <div className="cw-hero-subname">{hero.subtitle}</div>
              <p className="cw-hero-desc">{hero.description}</p>

              <div className="cw-hero-stats">
                {hero.stats.map((s) => (
                  <div key={s.label}>
                    <div className="cw-stat-val">{s.value}</div>
                    <div className="cw-stat-lbl">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="cw-cta-group">
                <Link href={hero.primaryCta.href} className="cw-btn">
                  {hero.primaryCta.label}
                </Link>
                <a href={hero.secondaryCta.href} className="cw-btn-alt">
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>

            <div className="cw-hero-visual">
              <div className="cw-hero-img">
                <img src={hero.image} alt={hero.imageAlt} />
                <div className="cw-img-tag">{hero.imageTag}</div>
              </div>
              <div className="cw-accent" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDENTIALS STRIP */}
      <section className="cw-creds">
        <div className="cw-wrap">
          <div className="cw-creds-track">
            {credentials.map((c) => (
              <div key={c.title} className="cw-cred">
                <div className="cw-cred-icon">{c.icon}</div>
                <div className="cw-cred-txt">
                  <strong>{c.title}</strong>
                  {c.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT AMIT PATHAK */}
      <section id="cw-about" className="cw-sec">
        <div className="cw-wrap">
          <div className="cw-about-grid">
            <div className="cw-about-visual cw-rev">
              <div className="cw-about-img">
                <img src={about.image} alt={about.imageAlt} />
              </div>
              <div className="cw-quote">
                <p>{about.quote}</p>
                <span>{about.quoteAuthor}</span>
              </div>
            </div>

            <div className="cw-about-text cw-rev cw-d1">
              <div className="cw-label">{about.eyebrow}</div>
              <h2 className="cw-title">{about.title}</h2>
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <div className="cw-hl-grid">
                {about.highlights.map((h) => (
                  <div key={h.title} className="cw-hl">
                    <div className="cw-hl-icon">{h.icon}</div>
                    <div className="cw-hl-title">{h.title}</div>
                    <div className="cw-hl-desc">{h.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ENDORSEMENT */}
      <section className="cw-sec cw-endorse">
        <div className="cw-wrap">
          <div className="cw-head-center cw-rev">
            <div className="cw-label is-center">{endorsement.eyebrow}</div>
            <h2 className="cw-title">{endorsement.title}</h2>
            <p className="cw-sub">{endorsement.subtitle}</p>
          </div>

          <div className="cw-endorse-grid">
            <div className="cw-endorse-photo cw-rev">
              <img src={endorsement.photo} alt={endorsement.photoAlt} />
              <div className="cw-endorse-tag">{endorsement.photoTag}</div>
            </div>

            <div className="cw-rev cw-d1">
              <div className="cw-endorse-letter">
                <img src={endorsement.letter} alt={endorsement.letterAlt} />
              </div>
              <p className="cw-endorse-cap">
                <strong>{endorsement.captionPrefix}</strong>
                {endorsement.captionRest}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. IMPACT STATS */}
      <section className="cw-sec cw-impact">
        <div className="cw-wrap">
          <div className="cw-impact-grid cw-rev">
            {impact.map((item) => (
              <div key={item.label} className="cw-impact-item">
                <div className="cw-impact-val">{item.value}</div>
                <div className="cw-impact-lbl">{item.label}</div>
                <div className="cw-impact-slbl">{item.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SERVICES */}
      <section className="cw-sec cw-services">
        <div className="cw-wrap">
          <div className="cw-head-center cw-rev">
            <div className="cw-label is-center">{services.eyebrow}</div>
            <h2 className="cw-title">{services.title}</h2>
            <p className="cw-sub">{services.subtitle}</p>
          </div>

          <div className="cw-serv-grid">
            {services.items.map((item, idx) => (
              <div
                key={item.num}
                className={`cw-serv cw-rev ${idx % 3 === 1 ? "cw-d1" : idx % 3 === 2 ? "cw-d2" : ""}`}
              >
                <div className="cw-serv-num">{item.num}</div>
                <div className="cw-serv-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 1% CLUB */}
      <section className="cw-sec">
        <div className="cw-wrap">
          <div className="cw-club-grid">
            <div className="cw-club-visual cw-rev">
              <div className="cw-club-badge">{club.badge}</div>
              <div className="cw-club-lbl">{club.badgeLabel}</div>
              <p className="cw-club-sub">{club.badgeSub}</p>
              <div className="cw-club-stat">
                <div className="cw-club-stat-val">{club.statVal}</div>
                <div className="cw-club-stat-txt">{club.statTxt}</div>
              </div>
            </div>

            <div className="cw-rev cw-d1">
              <div className="cw-label">{club.eyebrow}</div>
              <h2 className="cw-title">{club.title}</h2>
              <p className="cw-sub">{club.subtitle}</p>
              <ul className="cw-club-list">
                {club.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div style={{ marginTop: "36px" }}>
                <Link href={club.cta.href} className="cw-btn">
                  {club.cta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="cw-sec cw-testi">
        <div className="cw-wrap">
          <div className="cw-head-center cw-rev">
            <div className="cw-label is-center">{testimonials.eyebrow}</div>
            <h2 className="cw-title">{testimonials.title}</h2>
            <p className="cw-sub">{testimonials.subtitle}</p>
          </div>

          <div className="cw-testi-grid">
            {testimonials.items.map((t, idx) => (
              <div
                key={t.name}
                className={`cw-testi-card cw-rev ${idx % 3 === 1 ? "cw-d1" : idx % 3 === 2 ? "cw-d2" : ""}`}
              >
                <div className="cw-testi-mark">&ldquo;</div>
                <p className="cw-testi-txt">{t.text}</p>
                <div className="cw-testi-author">
                  <div className="cw-avatar">{t.initial}</div>
                  <div>
                    <div className="cw-testi-name">{t.name}</div>
                    <div className="cw-testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PROGRAMS */}
      <section className="cw-sec">
        <div className="cw-wrap">
          <div className="cw-head-center cw-rev">
            <div className="cw-label is-center">{programs.eyebrow}</div>
            <h2 className="cw-title">{programs.title}</h2>
            <p className="cw-sub">{programs.subtitle}</p>
          </div>

          <div className="cw-prog-grid">
            {programs.items.map((p, idx) => (
              <div
                key={p.title}
                className={`cw-prog cw-rev ${idx === 1 ? "cw-d1" : idx === 2 ? "cw-d2" : ""}`}
              >
                <div className="cw-prog-top">
                  <div className="cw-prog-tag">{p.tag}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
                <div className="cw-prog-bottom">
                  <Link href={p.href} className="cw-prog-link">
                    {p.linkLabel}
                  </Link>
                  <span className="cw-prog-fmt">{p.format}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="cw-sec cw-final">
        <div className="cw-wrap cw-rev">
          <div className="cw-label is-center">{finalCta.eyebrow}</div>
          <h2 className="cw-title">{finalCta.title}</h2>
          <p className="cw-sub">{finalCta.subtitle}</p>
          <div className="cw-final-btns">
            <Link href={finalCta.primaryCta.href} className="cw-btn">
              {finalCta.primaryCta.label}
            </Link>
            <Link href={finalCta.secondaryCta.href} className="cw-btn-alt">
              {finalCta.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Group Button */}
      <a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="cw-wa"
        aria-label="Join us on WhatsApp"
        title="Join us on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.453 1.344-2.016 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-3-1.297-4.953-4.328-5.109-4.531-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.781-.375.203 0 .391 0 .563.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.328.016.531-.094.203-.156.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.313-.141.625.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.141.078.797-.172 1.5z" />
        </svg>
      </a>
    </div>
  );
}
