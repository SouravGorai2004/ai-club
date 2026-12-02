import { coreTeam, coreTeamIntro, facultyCoordinators } from "../content/coreTeam.js";
import { Avatar, LinkList, PageHero, PlaceholderTag } from "../components/common.jsx";
import { Reveal } from "../components/motion.jsx";
import { usePageTitle } from "../utils/helpers.js";

export default function Team() {
  usePageTitle("Core Team");
  return (
    <>
      <PageHero index="04" label={coreTeamIntro.label} title={["The *students*", "behind the club."]} lede={coreTeamIntro.lede} className="pagehero--team" />

      <section className="section team-roster">
        <div className="container">
          <div className="team-roster__top">
            <p className="mono">Demo roster · replace before publishing</p>
            <p className="mono">{String(coreTeam.length).padStart(2, "0")} / DEMO MEMBERS</p>
          </div>
          <ul className="roster">
            {coreTeam.map((m, i) => {
              const profileLinks = [
                ...(m.linkedin ? [{ label: "LinkedIn", href: m.linkedin }] : []),
                ...(m.website ? [{ label: "Personal website", href: m.website }] : []),
                ...(m.links || []),
              ];
              return (
                <Reveal as="li" key={m.name + i} className={`member ${i === 0 ? "member--lead" : ""}`} y={8} delay={(i % 3) * 0.06}>
                  <div className="member__photo">
                    <Avatar name={m.name} photo={m.photo} ratio="4 / 3" className="member__avatar" />
                    <span className="member__idx mono">{String(i + 1).padStart(2, "0")}</span>
                    {m.placeholder && <span className="member__flag"><PlaceholderTag>Demo profile</PlaceholderTag></span>}
                  </div>
                  <div className="member__body">
                    <p className="member__role mono">{m.role}</p>
                    <h3 className="member__name">{m.name}</h3>
                    <p className="member__meta">{[m.branch, m.year].filter(Boolean).join(" · ")}</p>
                    {m.bio && <p className="member__bio">{m.bio}</p>}
                    <LinkList links={profileLinks} />
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section faculty">
        <div className="container">
          <div className="faculty__intro">
            <Reveal as="p" className="mono faculty__label">{facultyCoordinators.label}</Reveal>
            <Reveal as="h2" className="display faculty__title" delay={0.05}>Guided by experience.</Reveal>
          </div>
          <ul className="faculty__list">
            {facultyCoordinators.items.map((f) => (
              <Reveal as="li" key={f.name} className="faculty__item" y={16}>
                <div className="faculty__photo"><Avatar name={f.name} photo={f.photo} ratio="1 / 1" /></div>
                <div>
                  <h3 className="faculty__name">{f.name} {f.placeholder && <PlaceholderTag>Demo profile</PlaceholderTag>}</h3>
                  <p className="faculty__role mono">{f.designation}</p>
                  {f.note && <p className="faculty__note">{f.note}</p>}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
