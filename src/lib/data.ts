import site from "@/data/site.json";
import routes from "@/data/routes.json";
export { site, routes };
export type Route = (typeof routes)[number];
