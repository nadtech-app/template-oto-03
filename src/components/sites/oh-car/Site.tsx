import site from "@/data/site.json";
import routes from "@/data/routes.json";

export type Route = { title: string; description: string; css: string[]; main: string };
export const pages = routes as Record<string, Route>;

const Html = ({ html }: { html: string }) => (
  <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
);

export const Header = () => <Html html={site.header} />;
export const Footer = () => <Html html={site.footer} />;

export function RouteView({ route }: { route: Route }) {
  return (
    <>
      {route.css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      <Html html={route.main} />
    </>
  );
}
