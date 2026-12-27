import BioPage from "../../components/BioPage";
import { createSiteMetadata } from "../../../lib/site-metadata";

export const metadata = createSiteMetadata({
  pageTitle: "Bio",
  path: "/bio",
});

export default function Page() {
  return <BioPage />;
}
