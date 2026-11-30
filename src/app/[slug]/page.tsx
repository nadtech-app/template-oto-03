import { notFound } from "next/navigation";
import { routes } from "@/lib/data";
import { RoutePage } from "@/lib/route-view";
export const dynamicParams = false;
export function generateStaticParams() { return routes.filter((x) => x.path.split("/").filter(Boolean).length === 1).map((x) => ({ slug: x.path.slice(1) })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const path = `/${slug}`; if (!routes.some((x) => x.path === path)) notFound(); return <RoutePage path={path} />; }
