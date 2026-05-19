interface SectionFallbackProps {
  label?: string;
  minHeight?: number | string;
}

export default function SectionFallback({
  label = "Loading section",
  minHeight = 1,
}: SectionFallbackProps) {
  return <div aria-busy="true" aria-label={label} style={{ minHeight }} />;
}
