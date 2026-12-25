import ServicePage from "@/components/ServicePage";
import { WEB_PAGE } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: WEB_PAGE.title, description: WEB_PAGE.description, path: "/web-apps" });

export default function WebApps() {
  return <ServicePage page={WEB_PAGE} />;
}
