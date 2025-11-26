import MobileShell from "@/components/layout/mobile-shell";
import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <MobileShell showTabBar={false}>
      <AuthForm mode="register" />
    </MobileShell>
  );
}

