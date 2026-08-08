import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
   Container
   One horizontal rhythm for the whole site. Wide, because editorial layouts
   need room to be asymmetric — the content inside spans a subset of columns.
   --------------------------------------------------------------------------- */
export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-12",
        size === "narrow" && "max-w-3xl",
        size === "default" && "max-w-[88rem]",
        size === "wide" && "max-w-[104rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Eyebrow — mono, tracked-out, uppercase. Section numbers and kickers.
   --------------------------------------------------------------------------- */
export function Eyebrow({
  children,
  index,
  className,
}: {
  children: ReactNode;
  /** Renders "01 —" before the label. */
  index?: string;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-ink-faint", className)}>
      {index ? (
        <>
          <span className="tabular text-accent">{index}</span>
          <span aria-hidden className="h-px w-6 bg-rule-strong" />
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}

/* ---------------------------------------------------------------------------
   Rule — the hairline. Used constantly; it's what makes the grid legible.
   --------------------------------------------------------------------------- */
export function Rule({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-rule", className)} />;
}

/* ---------------------------------------------------------------------------
   Section — consistent vertical rhythm + a top rule + numbered eyebrow.
   Every homepage block goes through this so the page has one cadence.
   --------------------------------------------------------------------------- */
export function Section({
  id,
  index,
  eyebrow,
  children,
  className,
  ruled = true,
}: {
  id?: string;
  index?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  ruled?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-20 sm:py-28 lg:py-36", className)}
    >
      <Container>
        {ruled ? <Rule className="mb-10 sm:mb-14" /> : null}
        {eyebrow ? (
          <Eyebrow index={index} className="mb-10 sm:mb-14">
            {eyebrow}
          </Eyebrow>
        ) : null}
        {children}
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Display heading — the serif voice.
   --------------------------------------------------------------------------- */
export function Display({
  children,
  as: Tag = "h2",
  size = "lg",
  className,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  size?: "xl" | "lg" | "md" | "sm";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "font-display text-balance",
        size === "xl" && "text-display-xl",
        size === "lg" && "text-display-lg",
        size === "md" && "text-display-md",
        size === "sm" && "text-display-sm",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------------------
   Buttons / CTAs
   Two weights only: solid for the single primary action on a view, ghost for
   everything else. Resisting a third variant is most of what keeps a design
   system looking designed.
   --------------------------------------------------------------------------- */
type ActionProps = {
  children: ReactNode;
  href: string;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
};

export function Action({
  children,
  href,
  variant = "ghost",
  external,
  className,
}: ActionProps) {
  const classes = cn(
    "group inline-flex items-center gap-2.5 rounded-full px-5 py-2.5",
    "eyebrow transition-colors duration-300",
    variant === "solid" &&
      "bg-ink text-paper hover:bg-accent hover:text-accent-ink",
    variant === "ghost" &&
      "border border-rule-strong text-ink hover:border-accent hover:text-accent",
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
      >
        &#8594;
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={classes}>
      {inner}
    </Link>
  );
}

/* ---------------------------------------------------------------------------
   Tag — stack chips, categories.
   --------------------------------------------------------------------------- */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow rounded-full border border-rule px-3 py-1.5 text-ink-muted">
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------------------
   MetricBlock — the headline numbers. Serif, large, with a mono label.
   --------------------------------------------------------------------------- */
export function MetricBlock({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note?: string;
}) {
  return (
    <div className="border-t border-rule pt-4">
      <p className="tabular font-display text-display-md text-accent">{value}</p>
      <p className="mt-1.5 text-sm leading-snug text-ink">{label}</p>
      {note ? (
        <p className="eyebrow mt-2 text-ink-faint normal-case tracking-normal">
          {note}
        </p>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   ImagePlate
   Every image slot on the site renders through this. Until a real file is
   dropped in, it shows a labelled placeholder with the intended aspect ratio
   — so the wireframe reads as deliberate rather than broken.
   --------------------------------------------------------------------------- */
export function ImagePlate({
  src,
  alt,
  ratio = "4/3",
  label,
  className,
  priority,
}: {
  src?: string;
  alt?: string;
  ratio?: "4/3" | "3/2" | "1/1" | "16/9" | "3/4";
  /** Shown inside the placeholder to say what belongs here. */
  label?: string;
  className?: string;
  priority?: boolean;
}) {
  const ratioClass =
    ratio === "4/3"
      ? "aspect-4/3"
      : ratio === "3/2"
        ? "aspect-3/2"
        : ratio === "1/1"
          ? "aspect-square"
          : ratio === "3/4"
            ? "aspect-3/4"
            : "aspect-video";

  if (!src) {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-paper-sunken",
          ratioClass,
          className,
        )}
      >
        {/* Diagonal hatch marks the slot as intentionally empty. */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, var(--rule) 0 1px, transparent 1px 11px)",
          }}
        />
        <p className="eyebrow relative z-10 max-w-[70%] text-center text-ink-faint">
          {label ?? "Image"}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden bg-paper-sunken", ratioClass, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images ship unoptimized */}
      <img
        src={src}
        alt={alt ?? ""}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] hover:scale-[1.03]"
      />
    </div>
  );
}
