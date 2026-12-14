import { LoginForm } from "@/components/login-form";

export function LoginFormCard() {
  return (
    <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-xl lg:w-1/2">
      <LoginForm variant="quick-task" />
    </div>
  );
}

