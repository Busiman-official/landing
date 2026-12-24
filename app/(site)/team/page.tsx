import Image from "next/image";
import Link from "next/link";
import { Crumbs } from "@/components/kit/Crumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { r } from "@/lib/routes";
import { pageMetadata, webPageLd } from "@/lib/seo";
import {
  CONTACT_EMAIL,
  COFOUNDER_LINKEDIN_URL,
  COFOUNDER_NAME,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_NAME,
  FOUNDER_PHONE_DISPLAY,
  FOUNDER_PHONE_TEL,
  absoluteUrl,
} from "@/lib/site";
import s from "./page.module.css";

const PATH = "/team";
const TITLE = "The Busiman team";
const DESCRIPTION = `Meet the people behind Busiman: its founder ${FOUNDER_NAME} and its co-founder ${COFOUNDER_NAME}, who leads marketing.`;

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

interface Person {
  id: string;
  name: string;
  /** The pills above the name. */
  roles: string[];
  /** One line for search engines. */
  jobTitle: string;
  photo: string;
  photoAlt: string;
  photoSize: { width: number; height: number };
  /** Which part of the picture stays visible inside the 4:5 frame. */
  photoFocus: string;
  linkedin: string;
  bio: string[];
  /** Only the founder's direct number is public. */
  callable: boolean;
}

const [founderFirst] = FOUNDER_NAME.split(" ");
const [cofounderFirst] = COFOUNDER_NAME.split(" ");

const PEOPLE: Person[] = [
  {
    id: "vishnu-goswami",
    name: FOUNDER_NAME,
    roles: ["Founder"],
    jobTitle: "Founder",
    photo: "/img/founder-vishnu-goswami.jpg",
    photoAlt: `${FOUNDER_NAME}, founder of Busiman`,
    photoSize: { width: 640, height: 786 },
    photoFocus: "50% 22%",
    linkedin: FOUNDER_LINKEDIN_URL,
    bio: [
      `${founderFirst} founded Busiman to take the day’s work off paper: the bill book, the stock register, the attendance sheet and the salary notebook. The idea is one app that the owner, the manager and the technician can all use on the phone they already carry.`,
      "Call him if something in Busiman does not fit the way your shop works.",
    ],
    callable: true,
  },
  {
    id: "sakshi-dubey",
    name: COFOUNDER_NAME,
    roles: ["Co-founder", "Head of marketing"],
    jobTitle: "Co-founder and Head of Marketing",
    photo: "/img/sakshi-dubey.jpg",
    photoAlt: `${COFOUNDER_NAME}, co-founder and head of marketing at Busiman`,
    photoSize: { width: 640, height: 800 },
    photoFocus: "50% 20%",
    linkedin: COFOUNDER_LINKEDIN_URL,
    bio: [
      `${cofounderFirst} is a co-founder of Busiman and leads its marketing. She runs the Meta ads and the social media, and her work is to turn a small ad budget into real conversations with shop owners.`,
    ],
    callable: false,
  },
];

const personLd = (p: Person) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.name,
  jobTitle: p.jobTitle,
  image: absoluteUrl(p.photo),
  url: absoluteUrl(`${PATH}#${p.id}`),
  sameAs: [p.linkedin],
  worksFor: { "@id": absoluteUrl("/#organization") },
});

export default function TeamPage() {
  return (
    <>
      <Crumbs trail={[{ name: "Team", path: PATH }]} />
      <JsonLd data={[webPageLd({ type: "AboutPage", name: TITLE, description: DESCRIPTION, path: PATH }), ...PEOPLE.map(personLd)]} />

      <div className="sec" style={{ paddingTop: 24, paddingBottom: 56 }}>
        <div className="wrap stack" style={{ gap: 18 }}>
          <span className="eyebrow">Our team</span>
          <h1 className="d1">The team behind Busiman.</h1>
          <p className="lead">Busiman is built by a small team. If you want to talk about your shop, call or write to us directly.</p>
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap stack" style={{ gap: 36 }}>
          {PEOPLE.map((p, i) => (
            <article key={p.id} id={p.id} className={s.card} aria-labelledby={`${p.id}-name`}>
              <Image
                className={s.photo}
                src={p.photo}
                alt={p.photoAlt}
                width={p.photoSize.width}
                height={p.photoSize.height}
                sizes="(max-width: 760px) 132px, 220px"
                style={{ objectPosition: p.photoFocus }}
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="stack" style={{ gap: 16 }}>
                <div className="stack" style={{ gap: 6, alignItems: "flex-start" }}>
                  <div className={s.tags}>
                    {p.roles.map((role) => (
                      <span key={role} className="tag">
                        {role}
                      </span>
                    ))}
                  </div>
                  <h2 id={`${p.id}-name`} className="d2">
                    {p.name}
                  </h2>
                </div>
                {p.bio.map((line) => (
                  <p key={line} className={s.bio}>
                    {line}
                  </p>
                ))}
                <div className={s.actions}>
                  {p.callable ? (
                    <a className="btn btn-amber" href={`tel:${FOUNDER_PHONE_TEL}`}>
                      Call {FOUNDER_PHONE_DISPLAY}
                    </a>
                  ) : null}
                  <a
                    className={p.callable ? "btn btn-line" : "btn btn-amber"}
                    href={p.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} on LinkedIn (opens in a new tab)`}
                  >
                    LinkedIn
                  </a>
                  <a className="btn btn-line" href={`mailto:${CONTACT_EMAIL}`}>
                    Email the team
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="on-ink" style={{ padding: "72px 0", marginTop: 40 }}>
        <div className="wrap stack" style={{ gap: 18, alignItems: "flex-start" }}>
          <h2 className="d2">Want to build this with us?</h2>
          <p className="lead">We are a small team. If you build, design, support or sell software for Indian businesses, say hello.</p>
          <Link className="btn btn-amber" href={r("Careers")}>
            Work with Busiman
          </Link>
        </div>
      </div>
    </>
  );
}
