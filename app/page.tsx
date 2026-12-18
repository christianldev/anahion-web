import { Suspense } from "react";
import { AtelierStory, BespokeBanner, ContactAndFooter, CraftValues, Hero, SiteHeader, TextureBanner } from "./components/home-shell";
import { IconicCatalog } from "./components/iconic-catalog";
import { getPublicStore } from "./data/products";

export default function Home() { return <Suspense fallback={<main className="min-h-screen bg-[#fcf9f8]" />}><StoreHome /></Suspense>; }

async function StoreHome() {
  const store = await getPublicStore();
  return <main className="bg-[#fcf9f8] text-[#1c1b1b]"><SiteHeader announcementText={store.content.announcementText} /><Hero title={store.content.heroTitle} subtitle={store.content.heroSubtitle} /><CraftValues /><IconicCatalog store={store} /><BespokeBanner /><AtelierStory title={store.content.aboutTitle} description={store.content.aboutText} /><TextureBanner /><ContactAndFooter title={store.content.contactTitle} description={store.content.contactDescription} /></main>;
}
