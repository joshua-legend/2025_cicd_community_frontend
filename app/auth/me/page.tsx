import MobileShell from "@/components/layout/mobile-shell";
import { ProfileScreen } from "@/components/profile/profile-screen";

export default function ProfilePage() {
  return (
    <MobileShell showTabBar>
      <ProfileScreen />
    </MobileShell>
  );
}

