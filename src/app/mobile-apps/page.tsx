import ServicePage from "@/components/ServicePage";
import { MOBILE_PAGE } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: MOBILE_PAGE.title, description: MOBILE_PAGE.description, path: "/mobile-apps" });

export default function MobileApps() {
  return <ServicePage page={MOBILE_PAGE} />;
}
