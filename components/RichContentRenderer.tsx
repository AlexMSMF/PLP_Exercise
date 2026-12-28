import type { ReactElement } from "react";
import { PromoBanner } from "@/components/PromoBanner";
import type { RichContent } from "@/types/richContent";

type RichContentRendererProps = {
  content: RichContent;
};

// The return type makes TypeScript report an error if a content type has no case here.
export function RichContentRenderer({
  content,
}: RichContentRendererProps): ReactElement {
  switch (content.type) {
    case "promoBanner":
      return <PromoBanner title={content.title} text={content.text} />;
  }
}
