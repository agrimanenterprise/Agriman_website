export interface ProductDetailFeature {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  slug: string;
  name: string;
  volume: string;
  shortDescription: string;
  storyIntro: string;
  cardImage: string;
  cardImageAlt: string;
  bottlePortrait: string;
  bottlePortraitAlt: string;
  productRevealImage: string;
  productRevealImageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  grapesImage: string;
  grapesImageAlt: string;
  honeyImage: string;
  honeyImageAlt: string;
  category: string;
  status: "active" | "coming-soon";
  ctaLabel: string;
  ctaHref: string;
  ctaNote: string;
  details: ProductDetailFeature[];
  storyChapters: {
    id: string;
    eyebrow: string;
    title: string;
    body: string;
    quote: string;
    media:
      | { type: "image"; src: string; alt: string }
      | { type: "video"; src: string; alt: string; poster: string };
  }[];
}

/**
 * Product catalog.
 * To add a new product later, append an entry here.
 * It will automatically appear on the landing page showcase and get a route at /products/[slug].
 */
export const products: Product[] = [
  {
    slug: "honey-grape",
    name: "Honey Grape",
    volume: "300ml",
    shortDescription:
      "Honey and grape beverage presented in a transparent hexagonal faceted PET bottle with a ribbed black screw cap and black-and-gold honeycomb label.",
    storyIntro:
      "You may have tried grape juice or grape wine, but have you ever sipped grape juice blended with the natural sweetness of honey? Trust me, once you try it, there’s no going back.",
    cardImage: "/images/hero-wide.jpg",
    cardImageAlt:
      "Honey Grape 300ml bottle surrounded by grapes and a flowing golden honey ribbon against a warm burgundy backdrop",
    bottlePortrait: "/images/bottle-portrait.jpg",
    bottlePortraitAlt:
      "Honey Grape 300ml transparent hexagonal faceted PET bottle filled with deep burgundy liquid and crowned with a ribbed black screw cap",
    productRevealImage: "/images/honey-grape-product-reveal.jpeg",
    productRevealImageAlt:
      "Honey Grape bottle with a white cap and deep burgundy drink, displayed outdoors beside grapes",
    heroImage: "/images/hero-wide.jpg",
    heroImageAlt:
      "Honey Grape 300ml hexagonal PET bottle with deep burgundy liquid, framed by dark grape clusters and a golden honey dipper",
    grapesImage: "/images/dew-kissed-burgundy-grapes.webp",
    grapesImageAlt: "Dew-covered burgundy grapes hanging beneath green vine leaves",
    honeyImage: "/images/golden-honeycomb-still-life.webp",
    honeyImageAlt: "Golden honey in a glass jar with a honey dipper and a piece of honeycomb",
    category: "Signature Beverage",
    status: "active",
    ctaLabel: "Enquire About Honey Grape",
    ctaHref: "/#contact",
    ctaNote: "[CTA destination to be confirmed — currently links to Contact section]",
    details: [
      {
        id: "cap",
        label: "01 / Closure",
        title: "Ribbed Black Screw Cap",
        description:
          "A tactile, ribbed black screw cap crowns the clear bottle collar, framing the dark silhouette cleanly above the burgundy liquid.",
        image: "/images/detail-cap.jpg",
        imageAlt: "Close-up of the ribbed black screw cap on the Honey Grape 300ml bottle",
      },
      {
        id: "label",
        label: "02 / Identity",
        title: "Honeycomb Black & Gold Label",
        description:
          "High-contrast typography inside a black-and-gold honeycomb border featuring the brand mark, Honey Grape title, and 300ml measure.",
        image: "/images/detail-label.jpg",
        imageAlt: "Close-up of the black-and-gold honeycomb label reading Honey Grape 300ml",
      },
      {
        id: "facets",
        label: "03 / Vessel",
        title: "Hexagonal Faceted PET Bottle",
        description:
          "Transparent PET shaped into crisp hexagonal shoulder planes designed to reflect light across the deep grape-red liquid inside.",
        image: "/images/detail-facets.jpg",
        imageAlt: "Close-up of the faceted hexagonal shoulder planes on the transparent Honey Grape bottle",
      },
    ],
    storyChapters: [
      {
        id: "story-concept",
        eyebrow: "Editorial I",
        title: "A Sweet Place to Begin",
        body: "We wanted to start a product of our own, and we had just one thing to begin with: honey. We decided to build a drink around it, with no added refined sugar, and went looking for the perfect partner. We found it in grape, a pairing that brought together rich sweetness, fruity freshness and a nourishing character.",
        quote: "We had just one thing to begin with: honey.",
        media: {
          type: "image",
          src: "/images/honey-grape-editorial-award.jpeg",
          alt: "Agriman representative receiving a certificate at an event",
        },
      },
      {
        id: "story-craft",
        eyebrow: "Editorial II",
        title: "Built Through Persistence",
        body: "The journey was far from easy. Fermentation was our biggest enemy, constantly threatening to turn our idea in a direction we never planned. But we kept experimenting, learning and improving until we overcame it. Today, Honey Grape is more than a drink; it is proof that a simple ingredient and a stubborn team can go a long way...",
        quote: "A simple ingredient and a stubborn team can go a long way.",
        media: {
          type: "video",
          src: "/videos/honey-grape-editorial.mp4",
          alt: "Looping Honey Grape product video",
          poster: "/images/honey-grape-product-reveal.jpeg",
        },
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
