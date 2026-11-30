type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  titleId: string;
  lede?: string;
};

export function SectionHeading({ index, label, title, titleId, lede }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">
        {index}
        <span className="mx-2 text-faint">/</span>
        {label}
      </p>
      <h2 id={titleId} className="mt-4 font-display text-4xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
        {title}
      </h2>
      {lede ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{lede}</p> : null}
    </div>
  );
}
