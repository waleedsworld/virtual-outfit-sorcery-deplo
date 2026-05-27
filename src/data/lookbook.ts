export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  occasion: string;
  description: string;
  tags: string[];
  imageUrl: string;
}

/**
 * Curated style inspiration for the Lookbook gallery.
 * Images are the same Zuhd product shots the try-on flow already uses,
 * so every look can be sent straight into the virtual try-on.
 */
export const lookbookItems: LookbookItem[] = [
  {
    id: "kuwaiti-modernity",
    title: "Kuwaiti Modernity",
    category: "Formal",
    occasion: "Eid & Celebrations",
    description: "A sharp, single-button silhouette that pairs heritage tailoring with a clean modern cut.",
    tags: ["thobe", "formal", "minimal", "premium"],
    imageUrl:
      "https://zuhd.store/cdn/shop/files/6KuwaitiModernity-SingleButtonBrillianceArtboard1_25e5b7f9-fce4-43e8-ae22-a7731079ad2f.jpg",
  },
  {
    id: "modern-thobe",
    title: "Modern Thobe",
    category: "Modern",
    occasion: "Everyday Elegance",
    description: "Relaxed drape with a contemporary collar — effortless from the office to dinner.",
    tags: ["thobe", "modern", "everyday", "relaxed"],
    imageUrl:
      "https://zuhd.store/cdn/shop/files/Artboard2_f1eceec2-50f2-4fd6-af95-edaa3fca71ea.jpg?v=1695285662&width=1080",
  },
  {
    id: "single-button-brilliance",
    title: "Single Button Brilliance",
    category: "Formal",
    occasion: "Weddings",
    description: "Statement tailoring with a crisp finish that photographs beautifully.",
    tags: ["formal", "wedding", "statement", "premium"],
    imageUrl:
      "https://zuhd.store/cdn/shop/products/6KuwaitiModernity-SingleButtonBrillianceArtboard1.jpg?v=1695127828&width=1080",
  },
  {
    id: "zuhd-style",
    title: "Zuhd Signature Style",
    category: "Traditional",
    occasion: "Friday Prayer",
    description: "The house signature — timeless lines with understated, refined detailing.",
    tags: ["traditional", "signature", "classic"],
    imageUrl:
      "https://zuhd.store/cdn/shop/files/9ZuhdStyle-ModernIslamicAttireArtboard1.jpg?v=1694082159&width=1080",
  },
  {
    id: "modern-islamic-attire",
    title: "Modern Islamic Attire",
    category: "Modern",
    occasion: "Everyday Elegance",
    description: "A versatile modern staple that layers well and moves with you.",
    tags: ["modern", "versatile", "everyday"],
    imageUrl:
      "https://zuhd.store/cdn/shop/products/Artboard1_fdb57087-f939-47bb-81c4-862fdba4503f.png?v=1695127396&width=1080",
  },
  {
    id: "kuwaiti-casual",
    title: "Kuwaiti Casual Ease",
    category: "Casual",
    occasion: "Weekend",
    description: "Same beloved cut, styled down for laid-back weekend comfort.",
    tags: ["casual", "comfort", "weekend"],
    imageUrl:
      "https://zuhd.store/cdn/shop/files/6KuwaitiModernity-SingleButtonBrillianceArtboard1_25e5b7f9-fce4-43e8-ae22-a7731079ad2f.jpg",
  },
  {
    id: "heritage-classic",
    title: "Heritage Classic",
    category: "Traditional",
    occasion: "Family Gatherings",
    description: "Rooted in tradition with the drape and dignity of a timeless thobe.",
    tags: ["traditional", "heritage", "classic"],
    imageUrl:
      "https://zuhd.store/cdn/shop/files/Artboard2_f1eceec2-50f2-4fd6-af95-edaa3fca71ea.jpg?v=1695285662&width=1080",
  },
  {
    id: "evening-refined",
    title: "Evening Refined",
    category: "Formal",
    occasion: "Evening Events",
    description: "Polished, deep-toned tailoring built for evening occasions.",
    tags: ["formal", "evening", "refined", "premium"],
    imageUrl:
      "https://zuhd.store/cdn/shop/products/6KuwaitiModernity-SingleButtonBrillianceArtboard1.jpg?v=1695127828&width=1080",
  },
  {
    id: "everyday-modern",
    title: "Everyday Modern",
    category: "Casual",
    occasion: "Everyday Elegance",
    description: "Clean, contemporary and endlessly wearable for the daily rotation.",
    tags: ["casual", "modern", "everyday", "versatile"],
    imageUrl:
      "https://zuhd.store/cdn/shop/products/Artboard1_fdb57087-f939-47bb-81c4-862fdba4503f.png?v=1695127396&width=1080",
  },
];

export const lookbookCategories: string[] = [
  "All",
  ...Array.from(new Set(lookbookItems.map((item) => item.category))),
];

/** Build a try-on deep link that preselects this look's garment. */
export const tryOnLinkFor = (item: LookbookItem): string => {
  const params = new URLSearchParams({
    garment: item.imageUrl,
    garmentTitle: item.title,
  });
  return `/try-on?${params.toString()}`;
};
