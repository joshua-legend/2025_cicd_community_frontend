import MobileShell from "@/components/layout/mobile-shell";
import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <MobileShell showTabBar={false}>
      <AuthForm mode="login" />
    </MobileShell>
  );
}

