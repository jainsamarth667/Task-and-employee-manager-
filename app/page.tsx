import { HomeTopBar } from "@/components/home/top-bar";
import { HeroLeft } from "@/components/home/hero-left";
import { HeroRightCard } from "@/components/home/hero-right-card";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col p-4 sm:p-6 lg:p-10">
        {/* Top bar */}
        <HomeTopBar />

        {/* Hero */}
        <section className="mt-10 flex flex-1 flex-col items-center gap-12 lg:mt-16 lg:flex-row lg:items-start lg:gap-16">
          {/* Left: copy */}
          <HeroLeft />

          {/* Right: focus card */}
          <HeroRightCard />
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
