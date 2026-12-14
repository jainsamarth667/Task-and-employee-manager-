import { LoginTopBar } from "@/components/login/top-bar";
import { LoginWelcomeCard } from "@/components/login/welcome-card";
import { LoginFormCard } from "@/components/login/form-card";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col p-4 sm:p-6 lg:p-10">
        {/* Top bar */}
        <LoginTopBar />

        {/* Content */}
        <section className="mt-10 flex flex-1 flex-col items-center justify-center gap-6 lg:mt-16 lg:flex-row lg:items-stretch lg:gap-8">
          {/* Left: welcome card */}
          <LoginWelcomeCard />

          {/* Right: sign-in card */}
          <LoginFormCard />
        </section>

        {/* Create account section */}
        <section className="mt-6 flex flex-col items-center justify-center text-center">
          <p className="text-xs sm:text-sm text-zinc-400">
            New here?{" "}
            <a
              href="/auth/sign-up"
              className="font-semibold text-cyan-400 hover:text-cyan-300 underline-offset-4 hover:underline"
            >
              Create a new account
            </a>
          </p>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
