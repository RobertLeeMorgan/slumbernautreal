import { Suspense } from "react";
import About from "../components/About";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Merch from "../components/Merch";
import MusicSection from "../components/MusicSection";
import { getRecords } from "../lib/getRecords";

async function MusicData() {
  const catalog = await getRecords();
  return <MusicSection catalog={catalog} />;
}

export default async function Home() {
  return (
    <>
      <main>
        <Hero />
        <Suspense
          fallback={
            <div
              className="px-5 py-24 text-center text-sm text-foreground-muted"
              role="status"
            >
              Gathering the music...
            </div>
          }
        >
          <MusicData />
        </Suspense>
        <Merch />
        <About />
      </main>
      <Footer />
    </>
  );
}
