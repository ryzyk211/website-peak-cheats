import { HomePage } from "../components/Site";
import { createSiteMetadata } from "../../lib/site-metadata";

export const metadata = createSiteMetadata({ path: "/" });

export default function Page() {
  return <HomePage />;
}
