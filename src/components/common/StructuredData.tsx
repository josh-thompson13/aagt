interface StructuredDataProps {
  data: Record<string, unknown>;
}

/** Emits a JSON-LD script tag. Data is built from trusted site constants only. */
export const StructuredData = ({ data }: StructuredDataProps) => {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from site constants, not user input
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};
