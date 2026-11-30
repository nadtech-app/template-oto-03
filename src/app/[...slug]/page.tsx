import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, RouteView } from "@/components/sites/oh-car/Site";

type Props = { params: Promise<{ slug: string[] }> };
const key = (slug: string[]) => "/" + slug.map(decodeURIComponent).join("/");

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).filter((p) => p !== "/").map((p) => ({ slug: p.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = pages[key((await params).slug)];
  return route ? { title: route.title, description: route.description } : {};
}

export default async function Page({ params }: Props) {
  const route = pages[key((await params).slug)];
  if (!route) notFound();
  return <RouteView route={route} />;
}
