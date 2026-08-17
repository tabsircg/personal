import { Fragment } from "react";
import Link from "next/link";

type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumb({
  crumbs,
  className = "",
}: {
  crumbs: Crumb[];
  className?: string;
}) {
  return (
    <nav className={`crumbs ${className}`.trim()} aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span aria-hidden="true" className="crumbs__sep">
              /
            </span>
          )}
          {crumb.href ? (
            <Link href={crumb.href} className="crumbs__link">
              {crumb.label}
            </Link>
          ) : (
            <span className="crumbs__current">{crumb.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
