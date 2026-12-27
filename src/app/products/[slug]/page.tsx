import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import { HoneyGrapeStory } from "@/components/HoneyGrapeStory";
import { ProductDetailTemplate } from "@/components/ProductDetailTemplate";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} ${product.volume}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} ${product.volume}`,
      description: product.shortDescription,
      images: [
        {
          url: product.heroImage,
          width: 1280,
          height: 720,
          alt: product.heroImageAlt,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  if (product.slug === "honey-grape") {
    return <HoneyGrapeStory product={product} />;
  }

  return <ProductDetailTemplate product={product} />;
}
