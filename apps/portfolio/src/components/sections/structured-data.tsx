import { homeGraph } from "@/lib/structured-data";

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(homeGraph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
