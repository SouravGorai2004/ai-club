import Hero from "../components/home/Hero.jsx";
import WeeklyIntro from "../components/home/WeeklyIntro.jsx";
import VisionStory from "../components/home/VisionStory.jsx";
import ToolsIndex from "../components/home/ToolsIndex.jsx";
import Benefits from "../components/home/Benefits.jsx";
import Statement from "../components/home/Statement.jsx";
import FinalCta from "../components/home/FinalCta.jsx";
import { Marquee } from "../components/common.jsx";
import { siteConfig } from "../content/siteConfig.js";
import { usePageTitle } from "../utils/helpers.js";

export default function Home() {
  usePageTitle("");
  return (
    <>
      <Hero />
      <Marquee items={siteConfig.ribbon} />
      <WeeklyIntro />
      <VisionStory />
      <ToolsIndex />
      <Benefits />
      <Statement />
      <FinalCta />
    </>
  );
}
