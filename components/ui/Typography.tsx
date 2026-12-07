import type { ElementType, HTMLAttributes, ReactNode } from 'react';

export type TypographyVariant =
  | 'DisplayXL'
  | 'HeroTitle'
  | 'PageTitle'
  | 'SectionTitle'
  | 'SubsectionTitle'
  | 'CardTitle'
  | 'ArticleTitle'
  | 'ArticleHeading'
  | 'BodyXL'
  | 'BodyLG'
  | 'Body'
  | 'BodySmall'
  | 'Eyebrow'
  | 'Caption'
  | 'Metadata'
  | 'StatNumber'
  | 'NavigationLabel'
  | 'FormLabel'
  | 'TechnicalCode';

const DEFAULT_TAG: Record<TypographyVariant, ElementType> = {
  DisplayXL: 'h1',
  HeroTitle: 'h1',
  PageTitle: 'h1',
  SectionTitle: 'h2',
  SubsectionTitle: 'h3',
  CardTitle: 'h4',
  ArticleTitle: 'h1',
  ArticleHeading: 'h2',
  BodyXL: 'p',
  BodyLG: 'p',
  Body: 'p',
  BodySmall: 'p',
  Eyebrow: 'span',
  Caption: 'figcaption',
  Metadata: 'span',
  StatNumber: 'span',
  NavigationLabel: 'span',
  FormLabel: 'label',
  TechnicalCode: 'code',
};

const VARIANT_CLASSES: Record<TypographyVariant, string> = {
  DisplayXL: 'font-[family-name:var(--font-display)] text-[length:var(--text-display-xl)] font-semibold leading-[1] tracking-[-0.035em]',
  HeroTitle: 'hero-title',
  PageTitle: 'font-[family-name:var(--font-display)] text-[length:var(--text-page-title)] font-semibold leading-[1.10] tracking-[-0.030em]',
  SectionTitle: 'section-title',
  SubsectionTitle: 'font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold leading-[1.20] tracking-[-0.020em]',
  CardTitle: 'font-[family-name:var(--font-display)] text-[length:var(--text-h5)] font-semibold leading-[1.30] tracking-[-0.015em]',
  ArticleTitle: 'font-[family-name:var(--font-display)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.15] tracking-[-0.025em]',
  ArticleHeading: 'font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-[1.20] tracking-[-0.020em]',
  BodyXL: 'font-[family-name:var(--font-body)] text-[length:var(--text-body-xl)] font-light leading-[1.50]',
  BodyLG: 'hero-description',
  Body: 'font-[family-name:var(--font-body)] text-[length:var(--text-body-md)] font-normal leading-[1.65]',
  BodySmall: 'font-[family-name:var(--font-body)] text-[length:var(--text-body-sm)] font-normal leading-[1.60]',
  Eyebrow: 'eyebrow',
  Caption: 'font-[family-name:var(--font-body)] text-[length:var(--text-caption)] font-normal leading-[1.50]',
  Metadata: 'font-[family-name:var(--font-body)] text-[length:var(--text-metadata)] font-normal leading-[1.50]',
  StatNumber: 'stat-number',
  NavigationLabel: 'font-[family-name:var(--font-body)] text-[length:var(--text-navigation)] font-normal leading-[1.40]',
  FormLabel: 'font-[family-name:var(--font-body)] text-[0.875rem] font-medium leading-[1.40]',
  TechnicalCode: 'font-[family-name:var(--font-mono)] text-[0.875rem] font-normal leading-[1.50]',
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: ElementType;
  children: ReactNode;
}

export function Typography({ variant = 'Body', as, className = '', children, ...rest }: TypographyProps) {
  const Component = as ?? DEFAULT_TAG[variant];
  const classes = `${VARIANT_CLASSES[variant]}${className ? ` ${className}` : ''}`;
  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}

export default Typography;
