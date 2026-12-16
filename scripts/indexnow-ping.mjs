// IndexNow ping for sohailworks.com (Bing/Yandex). Run after deploy, once key file is live.
// Usage: node scripts/indexnow-ping.mjs [url ...]   (no args = all sitemap URLs)
const HOST = "www.sohailworks.com";
const KEY = "14a39fc2173928e0802ab33aef00c9c6";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

async function sitemapUrls() {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
}

const urls = process.argv.slice(2).length ? process.argv.slice(2) : await sitemapUrls();
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});
console.log("Submitted", urls.length, "URLs. IndexNow status:", res.status);
