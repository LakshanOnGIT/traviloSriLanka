export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  return (
    <div className={`grid gap-3 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <span className={`text-xs font-bold uppercase tracking-[0.22em] ${dark ? 'text-saffron-300' : 'text-saffron-600'}`}>{eyebrow}</span>
      <h2 className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {intro && <p className={`text-lg leading-relaxed ${dark ? 'text-lagoon-100/80' : 'text-ink-soft'}`}>{intro}</p>}
    </div>
  );
}
