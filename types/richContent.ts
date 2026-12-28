export type PromoBannerContent = {
  type: "promoBanner";
  title: string;
  text: string;
};

// To support a new component type, add it here: RichContent = PromoBannerContent | NewContent
export type RichContent = PromoBannerContent;

export type RichContentSlot = {
  id: string;
  // The content shows after this many rows of products.
  afterRow: number;
  content: RichContent;
};
