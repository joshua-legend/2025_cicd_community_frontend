import MobileShell from "@/components/layout/mobile-shell";
import { WriteForm } from "@/components/write/write-form";

export default function WritePage() {
  return (
    <MobileShell showTabBar={false}>
      <WriteForm />
    </MobileShell>
  );
}

