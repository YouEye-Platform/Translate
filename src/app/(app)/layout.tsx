import { getPageSession } from "@/lib/auth/page-session";
import { createApiClient } from "@/lib/api";
import { InstallBanner } from "@/components/pwa/install-banner";
import { TranslateHeader } from "@/components/layout/translate-header";
import { TranslateNavigation } from "@/components/layout/translate-navigation";
import { LaunchRequirementsBanner } from "@/components/launch-requirements-banner";

const api = createApiClient("ye-translate");

/**
 * The app's own pages: the header, the app's places and the phone's bar around them. The embeds (`src/app/embed/`)
 * are outside this group, so the server never sends them the header or the overlay frames its buttons load. The URLs
 * are the same: a folder in parentheses is not part of the path.
 */
export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getPageSession("ye-translate").catch(() => null);
  const launchRequirements = session ? await api.getLaunchRequirements(session.userId) : null;

  return (
    <>
      {session && <TranslateHeader />}
      {session && <LaunchRequirementsBanner appName="Translate" requirements={launchRequirements} />}
      <div className={session ? "translation-app-layout" : undefined}>
        {session && <TranslateNavigation />}
        <main className="min-w-0">{children}</main>
      </div>
      <InstallBanner appName="Translate" />
    </>
  );
}
