import { getTranslations } from "@/api/translations";

export default async function sitemap() {
  const translations = await getTranslations();

  const sitemapTranslations = translations.map((element) => ({
    url: `https://www.splash-greco.it/${btoa(element.id)}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  }));

  return [
    {
      url: "https://www.splash-greco.it/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...sitemapTranslations,
  ];
}
