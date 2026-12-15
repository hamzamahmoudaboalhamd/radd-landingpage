// Vercel build: replaces tokens and copies the site into dist/.
// SITE_URL      : final public address (set in Vercel > Settings > Environment Variables when you add a custom domain).
// APP_URL       : address of the clinic app (the "ابدأ دلوقتي" buttons point here).
// GOOGLE_SITE_VERIFICATION : optional token from Google Search Console (HTML tag method).
// CONTACT_EMAIL : optional, publishes /.well-known/security.txt (security contact).
const fs = require('fs'), path = require('path');
const strip = u => String(u || '').replace(/\/+$/, '');
let site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
if (!site) { console.warn('SITE_URL not set: using http://localhost:3000 (fine for local test only)'); site = 'http://localhost:3000'; }
site = strip(site); if (!/^https?:\/\//.test(site)) site = 'https://' + site;
const app = strip(process.env.APP_URL || 'https://hamzamahmoudaboalhamd.github.io/radd') + '/';
const gsc = String(process.env.GOOGLE_SITE_VERIFICATION || '').replace(/[^A-Za-z0-9_-]/g, '');
const lastmod = new Date().toISOString().slice(0, 10);
const SKIP = new Set(['dist', 'node_modules', '.git', 'build.js', 'vercel.json', 'package.json', 'README.md']);
const TEXT = /\.(html|xml|txt|webmanifest|json|css|js)$/;
function copy(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const n of fs.readdirSync(src)) {
    if (SKIP.has(n) && src === __dirname) continue;
    const s = path.join(src, n), d = path.join(dst, n);
    if (fs.statSync(s).isDirectory()) copy(s, d);
    else if (TEXT.test(n)) fs.writeFileSync(d, fs.readFileSync(s, 'utf8').replace(/__SITE_URL__/g, site).replace(/__APP_URL__/g, app).replace(/__LASTMOD__/g, lastmod).replace(/<!--GSC-->/g, gsc ? '<meta name="google-site-verification" content="' + gsc + '">' : ''));
    else fs.copyFileSync(s, d);
  }
}
fs.rmSync(path.join(__dirname, 'dist'), { recursive: true, force: true });
copy(__dirname, path.join(__dirname, 'dist'));
const mail = String(process.env.CONTACT_EMAIL || '').trim();
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
  const d = path.join(__dirname, 'dist', '.well-known'); fs.mkdirSync(d, { recursive: true });
  const exp = new Date(Date.now() + 300 * 864e5).toISOString();
  fs.writeFileSync(path.join(d, 'security.txt'), 'Contact: mailto:' + mail + '\nExpires: ' + exp + '\nPreferred-Languages: ar, en\nCanonical: ' + site + '/.well-known/security.txt\n');
}
console.log('built ->', site, '| app ->', app);
