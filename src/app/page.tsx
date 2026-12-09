import React from "react";
import Hero from "@/components/home/Hero";
import InteractiveBento from "@/components/home/InteractiveBento";
import LifecycleStrip from "@/components/home/LifecycleStrip";
import Reveal from "@/components/ui/Reveal";
import { getHomeContent, getSiteImages } from "@/lib/content";

export default async function HomePage() {
  const [siteImages, homeContent] = await Promise.all([
    getSiteImages(),
    getHomeContent(),
  ]);
  return (
    <>
      <Reveal><Hero /></Reveal>
      <Reveal><InteractiveBento siteImages={siteImages} homeContent={homeContent} /></Reveal>
      <Reveal><LifecycleStrip /></Reveal>
    </>
  );
}
