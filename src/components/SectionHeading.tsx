import DynamicIcon from './DynamicIcon';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-10 lg:mb-14`}>
      {eyebrow && (
        <div className={`eyebrow mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="w-8 h-px bg-accent-500" />
          {eyebrow}
        </div>
      )}
      <h2 className={`section-title ${light ? '!text-white' : ''}`}>{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${align === 'center' ? 'mx-auto' : ''} ${light ? '!text-navy-200' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
