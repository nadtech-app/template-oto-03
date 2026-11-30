import { notFound } from "next/navigation";
import { routes } from "@/lib/data";
import { RouteView } from "@/components/sites/oh-car/Site";
export function RoutePage({ path, page = 1 }: { path: string; page?: number }) { const item = routes.find((x) => x.path === path); if (!item) notFound(); return <RouteView item={item} page={page} />; }
