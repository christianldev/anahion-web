import { AtelierStory, BespokeBanner, ContactAndFooter, CraftValues, Hero, SiteHeader, TextureBanner } from "./components/home-shell";
import { IconicCatalog } from "./components/iconic-catalog";

export default function Home() { return <main className="bg-[#fcf9f8] text-[#1c1b1b]"><SiteHeader /><Hero /><CraftValues /><IconicCatalog /><BespokeBanner /><AtelierStory /><TextureBanner /><ContactAndFooter /></main>; }
