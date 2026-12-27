import { notFound } from "next/navigation";
import { ProductDetailPage } from "../../../components/Site";
import { SHOP_PRODUCTS } from "../../../../lib/shop-products";
import { createSiteMetadata } from "../../../../lib/site-metadata";

export const metadata = createSiteMetadata({
  pageTitle: "Product",
  path: "/product",
});

export default async function Page({ params }) {
  const { slug } = await params;
  // An unknown slug would otherwise show the first product of the catalogue.
  if (!SHOP_PRODUCTS.some((product) => product.slug === slug)) notFound();

  return <ProductDetailPage slug={slug} />;
}
