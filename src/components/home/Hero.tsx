import React from "react";
import { getHeroMetrics, getHomeContent, getSiteImages, getSiteSettings } from "@/lib/content";
import HeroClient from "./HeroClient";

export default async function Hero() {
  const [siteSettings, siteImages, heroMetrics, homeContent] = await Promise.all([
    getSiteSettings(),
    getSiteImages(),
    getHeroMetrics(),
    getHomeContent(),
  ]);
  return (
    <HeroClient
      siteSettings={siteSettings}
      heroImage={siteImages.heroImage}
      siteImages={siteImages}
      heroMetrics={heroMetrics}
      homeContent={homeContent}
    />
  );
}
