import { AtelierExperience } from "./components/atelier-experience";
import { Collections, Hero, SiteFooter, SiteHeader } from "./components/home-shell";
import { IconicCatalog } from "./components/iconic-catalog";
import { SocialProof } from "./components/social-proof";

export default function Home() {
  return <main className="bg-[#fcf9f8] text-[#1b1c1c]"><SiteHeader/><Hero/><Collections/><IconicCatalog/><div id="proceso-artesanal"><AtelierExperience/></div><SiteFooter><SocialProof/></SiteFooter></main>;
}
