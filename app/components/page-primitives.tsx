import Link from "next/link";
import type { ReactNode } from "react";

export function PageEyebrow({
  index,
  children,
}: {
  index: string;
  children: ReactNode;
}) {
  return (
    <p className="page-eyebrow">
      <span>{index}</span>
      {children}
    </p>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const content = (
    <>
      <span>{children}</span>
      <i aria-hidden="true">↗</i>
    </>
  );

  if (external) {
    return (
      <a
        className="arrow-link"
        href={href}
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link className="arrow-link" href={href}>
      {content}
    </Link>
  );
}

export function SectionIntro({
  kicker,
  title,
  body,
}: {
  kicker: ReactNode;
  title: ReactNode;
  body?: ReactNode;
}) {
  return (
    <header className="section-intro">
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {body ? <p className="section-body">{body}</p> : null}
    </header>
  );
}
