import { Breadcrumb } from "./Breadcrumb";

export default function PageTitle({
  heading,
  tagline,
}: {
  heading: string;
  tagline: string;
}) {
  return (
    <header className="blog-head">
      <Breadcrumb
        className="blog-head__crumbs"
        crumbs={[{ label: "tabsircg.com", href: "/" }, { label: "blog" }]}
      />

      <h1 className="blog-head__title">
        {heading}
        <span className="blog-head__stop">.</span>
      </h1>

      <p className="blog-head__tagline">{tagline}</p>
    </header>
  );
}
