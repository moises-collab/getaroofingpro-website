const states = ['missouri', 'illinois', 'kansas', 'wisconsin', 'minnesota', 'iowa', 'nebraska'];

const pages = [
  { url: 'https://www.getaroofingpro.com/', priority: '1.0', changefreq: 'weekly' },
  { url: 'https://www.getaroofingpro.com/services/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/services/storm-damage/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/services/roof-replacement/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/services/hail-damage/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/services/roof-leak-repair/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/services/insurance-claims/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/services/free-inspections/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/service-areas/', priority: '0.8', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/about/', priority: '0.8', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/contact/', priority: '0.8', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/book-inspection/', priority: '0.9', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/gallery/', priority: '0.7', changefreq: 'monthly' },
  { url: 'https://www.getaroofingpro.com/blog/', priority: '0.7', changefreq: 'weekly' },
  { url: 'https://www.getaroofingpro.com/financing/', priority: '0.7', changefreq: 'monthly' },
  ...states.map(s => ({ url: `https://www.getaroofingpro.com/roofing-services/${s}/`, priority: '0.9', changefreq: 'monthly' })),
];

const today = new Date().toISOString().split('T')[0];

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${p.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
