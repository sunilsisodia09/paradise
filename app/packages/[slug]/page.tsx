import { notFound } from "next/navigation";
import PageHero from "@/components/Common/PageHero";
import PackageDetails from "@/components/Packages/PackageDetails";
import { packages } from "@/data/packages";
export function generateStaticParams(){return packages.map(p=>({slug:p.slug}))}
export default async function PackagePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=packages.find(p=>p.slug===slug);if(!item)notFound();return <><PageHero eyebrow="PACKAGE DETAILS" title={item.title} description={item.description}/><section className="section"><div className="container"><PackageDetails item={item}/></div></section></>}
