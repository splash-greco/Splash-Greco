import { getVersioni } from "@/lib/versioni";

export default async function sitemap() {
  const versioni = await getVersioni();

  const versioniPerSitemap = versioni.map((element) => ({
    url: `https://www.splash-greco.it/${btoa(element.id)}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: "https://www.splash-greco.it/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...versioniPerSitemap,
  ];
}
