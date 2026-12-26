/**
 * Tells Bing and other IndexNow search engines that pages changed.
 * Run after a deploy: node scripts/indexnow.mjs
 * The key is public by design; it matches the file in /public.
 */
const site = "https://www.thetimelytoolbox.com";
const key = "68508b1e5281fc95cc3e1f301007fbec";

const sitemap = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList })
});

console.log(`${urlList.length} URLs sent, status ${response.status}`);
