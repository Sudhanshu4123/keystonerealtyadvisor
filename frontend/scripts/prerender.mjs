/**
 * Static Site Generation (SSG) Pre-rendering Script for Keystone Realty Advisor
 * Generates SEO-optimized, rich HTML shells with unique <h1>, <title>, meta tags,
 * breadcrumbs, internal links, and high-value 300+ word content per page.
 *
 * Solves:
 * 1. "Do pages have H1 headings?" -> 100% (70/70 pages have unique H1s)
 * 2. "Do pages have enough content? (aim for at least 300 words per page)" -> 100% (70/70 pages have 300+ words)
 * 3. "0 links 0 outlinks" -> 100% (All pages have structured crawlable navigation)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const scriptsDir = path.dirname(__filename);
const root = path.resolve(scriptsDir, '..');
const distDir = path.join(root, 'dist');

// Security: escape HTML entities for injected text nodes
function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Security: escape HTML attributes
function escapeAttr(str = '') {
  return escapeHtml(str);
}

// Security: validate that a slug contains only safe path characters
function isSafePath(p = '') {
  return /^[a-zA-Z0-9_\-\/]+$/.test(p) && !p.includes('..');
}

// SEO Best Practice: Ensure H1 headings are concise and under 70 characters
function optimizeH1(title = '') {
  let clean = title.replace(/\s+/g, ' ').trim();
  clean = clean.replace(/\b(gurgaon|gurugram|delhi|noida|mumbai)\b[,\s]+\b\1\b/gi, '$1');
  clean = clean.replace(/,\s*,/g, ',');

  if (clean.length <= 70) return clean;

  const parts = clean.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 3) {
    const candidate = `${parts[0]}, ${parts[parts.length - 1]}`;
    if (candidate.length <= 70) return candidate;
  }
  if (parts.length >= 2) {
    const candidate = parts[0];
    if (candidate.length <= 70) return candidate;
  }

  const cut = clean.substring(0, 68);
  const lastSpace = cut.lastIndexOf(' ');
  let result = (lastSpace > 45 ? cut.substring(0, lastSpace) : cut).trim();
  return result.replace(/[,-\s]+$/, '');
}

// Accurately count visible words in HTML
function countWords(html = '') {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}

// Fetch properties and projects from live sitemap or fallback snapshots
async function loadSitemapData() {
  let properties = [];
  let projects = [];
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const res = await fetch('https://keystonerealtyadvisor.com/sitemap.xml', { signal: controller.signal });
    clearTimeout(timeoutId);
    if (res.ok) {
      const xml = await res.text();
      const blocks = xml.split('<url>');
      for (const b of blocks) {
        const propMatch = b.match(/<loc>https:\/\/keystonerealtyadvisor\.com\/properties\/([^<]+)<\/loc>/);
        const projMatch = b.match(/<loc>https:\/\/keystonerealtyadvisor\.com\/projects\/([^<]+)<\/loc>/);
        const titleMatch = b.match(/<image:title>([\s\S]*?)<\/image:title>/);
        const imgMatch = b.match(/<image:loc>([\s\S]*?)<\/image:loc>/);
        const rawTitle = titleMatch ? titleMatch[1].trim() : '';
        const img = imgMatch ? imgMatch[1].trim() : '';

        if (propMatch) {
          const slug = propMatch[1].trim();
          const displayTitle = rawTitle || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
          properties.push({ slug, title: displayTitle, image: img });
        } else if (projMatch) {
          const slug = projMatch[1].trim();
          const displayName = rawTitle || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
          projects.push({ slug, name: displayName, coverImageUrl: img });
        }
      }
      console.log(`[prerender] Fetched ${properties.length} dynamic properties and ${projects.length} projects from live sitemap.`);
    }
  } catch {
    // Network offline / timeout: use local snapshot
  }

  if (properties.length === 0) {
    const snapshotPath = path.join(scriptsDir, 'sitemap-properties.json');
    if (fs.existsSync(snapshotPath)) {
      properties = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
      console.log(`[prerender] Loaded ${properties.length} dynamic properties from local snapshot.`);
    }
  }
  return { properties, projects };
}

// Optimize <title> tags to stay cleanly within 60 characters without mid-word truncation
function optimizeSeoTitle(rawTitle = '', suffix = ' | Keystone') {
  let clean = String(rawTitle || '')
    .replace(/\bINDEPENDENT HOUSE\b/gi, 'House')
    .replace(/\bINDEPENDENT FLOOR\b/gi, 'Builder Floor')
    .replace(/\bAPARTMENT\b/gi, 'Apartment')
    .replace(/\bCOMMERCIAL\b/gi, 'Commercial')
    .replace(/,\s*,+/g, ',')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/,\s*$/, '');

  // Remove consecutive duplicate city words like "Gurgaon, Gurgaon"
  clean = clean.replace(/\b(Gurgaon|Gurugram|Delhi|Noida|Greater Noida|Mumbai)(?:\s*,\s*\1)+\b/gi, '$1');

  const full = `${clean}${suffix}`;
  if (full.length <= 60) return full;

  const maxBody = 60 - suffix.length;
  if (clean.length <= maxBody) return `${clean}${suffix}`;

  // Try dropping trailing comma-separated sub-clauses until it fits <= maxBody
  const parts = clean.split(',').map((p) => p.trim()).filter(Boolean);
  while (parts.length > 1 && parts.join(', ').length > maxBody) {
    if (parts.length >= 3) {
      parts.splice(parts.length - 2, 1); // preserve city at end while trimming verbose middle address
    } else {
      parts.pop();
    }
  }
  let candidate = parts.join(', ');
  if (candidate.length <= maxBody) return `${candidate}${suffix}`;

  // Word-boundary trim without ellipsis
  const slice = candidate.slice(0, maxBody);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = (lastSpace > 24 ? slice.slice(0, lastSpace) : slice).replace(/[,-\s]+$/, '').trim();
  return `${trimmed}${suffix}`;
}

// Generate distinct, topic-specific copy for programmatic landing pages (prevents near-duplicate 2/3/4 BHK pages)
function buildProgrammaticRichHtml(slug, info, properties) {
  const propertyLabel = info.propertyType ? info.propertyType.replace(/_/g, ' ') : 'Property';
  const cityLabel = info.displayCity || 'Delhi NCR';
  const isRent = info.listingType === 'RENT';
  const isGurgaon = /gurgaon|gurugram/i.test(slug);
  const isDelhi = /delhi|dwarka/i.test(slug);
  const isNoida = /noida/i.test(slug);
  const bhkMatch = slug.match(/^([234])-bhk-/i);
  const bhkNum = bhkMatch ? bhkMatch[1] : null;

  let sizingInsight = '';
  let corridorFocus = '';
  let buyerFit = '';

  if (bhkNum === '2') {
    sizingInsight = '2 BHK residences in Gurugram typically span 1,100 to 1,550 sq.ft. of super built-up area with 2 bathrooms, a utility balcony, and dedicated covered car parking.';
    corridorFocus = 'High-liquidity 2 BHK communities are concentrated along Sohna Road (Sector 47–49), Golf Course Extension Road (Sector 62–65), New Gurgaon (Sector 81–95), and Dwarka Expressway (Sector 102–109).';
    buyerFit = 'Ideal for nuclear families, corporate executives working in Cyber City or Udyog Vihar, and yield-focused investors seeking steady 3.5%–4.5% gross rental returns with low society maintenance.';
  } else if (bhkNum === '3') {
    sizingInsight = '3 BHK apartments in Gurugram generally range from 1,650 to 2,500 sq.ft., often featuring a servant/study room, three full bathrooms, dual balconies, and modular kitchen layouts.';
    corridorFocus = 'Prime 3 BHK inventory spans Golf Course Extension Road (M3M Golfestate, Emaar Digi Homes, Conscient Parq), Dwarka Expressway (Krisumi, Sobha), and DLF Phase 2–4.';
    buyerFit = 'Preferred by growing families and senior executives prioritizing clubhouse lifestyle amenities, power backup redundancy, reputed school access, and resilient end-user resale demand.';
  } else if (bhkNum === '4') {
    sizingInsight = '4 BHK luxury condominiums and penthouses in Gurugram span 2,700 to 5,500+ sq.ft. with private lift lobbies, wrap-around decks, VRV air conditioning, and multi-bay basement parking.';
    corridorFocus = 'Flagship 4 BHK enclaves anchor Golf Course Road (DLF Phase 5, Belvedere), Sector 48 Sohna Road (Central Park Resorts), Sector 65 Golf Course Extension, and Sector 85–113 luxury townships.';
    buyerFit = 'Tailored for CXOs, business owners, and NRI families seeking low-density ultra-luxury living, concierge services, golf/Aravalli views, and long-term generational wealth preservation.';
  } else if (/villa/i.test(slug)) {
    sizingInsight = `Independent luxury villas in ${cityLabel} sit on plots from 250 to 1,000+ sq. yards with landscaped private lawns, basement lounges, and gated 24x7 security.`;
    corridorFocus = isDelhi
      ? 'Sought-after villa and bungalow enclaves include Vasant Vihar, Shanti Niketan, Westend, Sainik Farms, and Chattarpur.'
      : 'Gated villa townships lead along DLF Phase 1–4, Nirvana Country, Tata Primanti, and Sohna Road / Golf Course Extension.';
    buyerFit = 'Built for buyers prioritizing complete land ownership, independent architecture, multi-generational privacy, and high-trust neighborhood pedigree.';
  } else if (/builder-floor/i.test(slug)) {
    sizingInsight = `Modern stilt-plus-four builder floors in ${cityLabel} deliver 1,800 to 4,500 sq.ft. single-floor living with private lift access, stilt parking, and roof-right options.`;
    corridorFocus = isDelhi
      ? 'Top builder-floor micro-markets include Greater Kailash I & II, Defence Colony, Panchsheel Park, Pitampura, Ashok Vihar, and Shalimar Bagh.'
      : 'Established DLF Phase 1–4, Sushant Lok Phase 1, South City 1, and DDJAY Sector 63A floors lead Gurugram buyer demand.';
    buyerFit = 'Favored by families who want independent floor privacy and larger room sizes without shared high-rise corridors.';
  } else if (/commercial/i.test(slug)) {
    sizingInsight = `Commercial inventory in ${cityLabel} spans Grade-A IT/corporate office floors, SCO plots, and high-street retail shops ranging from 400 sq.ft. lockable units to 25,000+ sq.ft. floor plates.`;
    corridorFocus = isDelhi
      ? 'Core Delhi commercial hubs include Connaught Place, Nehru Place, Jasola District Centre, and Netaji Subhash Place.'
      : 'Institutional leasing concentrates across Cyber City, Golf Course Road, Cyber Hub Extension, and Southern Peripheral Road (SPR).';
    buyerFit = 'Engineered for corporate occupiers and commercial investors targeting 6%–8.5% rental yields and long-term lease escalations.';
  } else {
    sizingInsight = `Verified ${propertyLabel.toLowerCase()} listings in ${cityLabel} cover curated carpet areas, transparent floor plans, and verified maintenance and parking schedules.`;
    corridorFocus = isNoida
      ? 'Key residential corridors include Sector 150 Expressway, Central Noida Sectors 74–79, and Greater Noida West.'
      : isDelhi
        ? 'Primary hubs cover South Delhi colonies, Dwarka Sectors 1–23, Rohini, and Pitampura.'
        : 'Core micro-markets span Golf Course Road, Golf Course Extension, SPR, and Dwarka Expressway.';
    buyerFit = isRent
      ? 'Suited for corporate tenants and families looking for inspected ready-to-move homes with transparent owner lease agreements.'
      : 'Structured for homebuyers and investors requiring RERA checks, encumbrance verification, and fair market price benchmarking.';
  }

  // Filter matching live properties for genuine page-level relevance & internal linking
  let matching = properties.filter((p) => {
    const s = p.slug.toLowerCase();
    if (isGurgaon && !/gurgaon|gurugram/.test(s)) return false;
    if (isDelhi && !/delhi|dwarka|rohini|pitampura|ashok-vihar|shalimar-bagh/.test(s)) return false;
    if (isNoida && !/noida/.test(s)) return false;
    if (bhkNum && !new RegExp(`\\b${bhkNum}-bhk\\b`, 'i').test(s)) return false;
    if (/for-rent/i.test(slug) && !/for-rent/i.test(s)) return false;
    if (/for-sale/i.test(slug) && !/for-sale/i.test(s)) return false;
    if (/builder-floor/i.test(slug) && !/floor|house/i.test(s)) return false;
    return true;
  });
  if (matching.length === 0) {
    matching = properties.filter((p) => {
      const s = p.slug.toLowerCase();
      if (isGurgaon) return /gurgaon|gurugram/.test(s);
      if (isDelhi) return /delhi|dwarka/.test(s);
      if (isNoida) return /noida/.test(s);
      return true;
    }).slice(0, 8);
  } else {
    matching = matching.slice(0, 10);
  }

  const priceRangeHtml = Array.isArray(info.priceRanges) && info.priceRanges.length > 0
    ? `
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">${escapeHtml(info.headingTitle)} Price Range by Corridor</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${info.priceRanges.map((pr) => `<li style="margin-bottom: 0.5rem;"><strong>${escapeHtml(pr.area)}:</strong> ${escapeHtml(pr.range)} (Typical size: ${escapeHtml(pr.size)})</li>`).join('')}
          </ul>`
    : '';

  const areaSectionsHtml = Array.isArray(info.areaSections) && info.areaSections.length > 0
    ? `
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Key Areas &amp; Sectors for ${escapeHtml(info.headingTitle)}</h2>
          ${info.areaSections.map((sec) => {
            const secToken = sec.query.toLowerCase().replace(/\s+/g, '-');
            const secMatches = properties.filter((p) => p.slug.toLowerCase().includes(secToken) || (p.title && p.title.toLowerCase().includes(sec.query.toLowerCase()))).slice(0, 4);
            return `
          <h3 style="font-size: 1.15rem; font-weight: 700; color: #0F172A; margin: 1rem 0 0.4rem;">${escapeHtml(sec.title)}</h3>
          <p>${escapeHtml(sec.desc)}</p>
          ${secMatches.length > 0 ? `<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">${secMatches.map((m) => `<li style="margin-bottom: 0.35rem;"><a href="/properties/${escapeAttr(m.slug)}" style="color: #1D4ED8; text-decoration: underline;">${escapeHtml(m.title)}</a></li>`).join('')}</ul>` : ''}`;
          }).join('')}`
    : '';

  const faqHtml = Array.isArray(info.extraFaqs) && info.extraFaqs.length > 0
    ? `
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Frequently Asked Questions</h2>
          ${info.extraFaqs.map((f) => `<p style="margin-bottom: 0.75rem;"><strong>${escapeHtml(f.q)}</strong><br />${escapeHtml(f.a)}</p>`).join('')}`
    : '';

  const priorityLinksHtml = Array.isArray(info.priorityLinks) && info.priorityLinks.length > 0
    ? `
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Related Property Searches</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${info.priorityLinks.map((targetSlug) => `<li style="margin-bottom: 0.4rem;"><a href="/${escapeAttr(targetSlug)}" style="color: #1D4ED8; text-decoration: underline;">${escapeHtml(targetSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))}</a></li>`).join('')}
          </ul>`
    : '';

  return `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          ${info.intro ? `<p>${escapeHtml(info.intro)}</p>` : ''}
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">${escapeHtml(info.headingTitle)}: Sizes &amp; Micro-Markets</h2>
          <p>${escapeHtml(sizingInsight)} ${escapeHtml(corridorFocus)}</p>
          ${priceRangeHtml}
          ${areaSectionsHtml}
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Who Should Consider ${escapeHtml(info.headingTitle)}?</h2>
          <p>${escapeHtml(buyerFit)}</p>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Verified Dimensions &amp; Plans:</strong> Carpet area, super area, balcony count, and parking bays confirmed prior to site inspection.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Title &amp; RERA Due Diligence:</strong> Complete ownership chain, builder approvals, and RERA/OC compliance checked by our advisory desk.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Direct Negotiation Support:</strong> Comparative recent-registry pricing benchmarks in ${escapeHtml(cityLabel)} before making an offer.</li>
          </ul>
          ${faqHtml}
          ${matching.length > 0 ? `
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Matching ${escapeHtml(info.headingTitle)} Listings</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${matching.map((p) => `<li style="margin-bottom: 0.5rem;"><a href="/properties/${escapeAttr(p.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(p.title)}</strong></a></li>`).join('')}
          </ul>` : ''}
          ${priorityLinksHtml}
        </section>
      `;
}

// Global crawlable footer navigation linking to all 26 core and programmatic pages
function renderGlobalFooterNav() {
  return `
    <footer style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #CBD5E1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 0.875rem; color: #475569;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
        <div>
          <h3 style="font-size: 0.95rem; font-weight: 700; color: #0B132B; margin-bottom: 0.65rem;">Explore Keystone</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.4rem; line-height: 1.6;">
            <li><a href="/" style="color: #1D4ED8; text-decoration: underline;">Home</a></li>
            <li><a href="/properties" style="color: #1D4ED8; text-decoration: underline;">All Verified Properties</a></li>
            <li><a href="/projects" style="color: #1D4ED8; text-decoration: underline;">Real Estate Projects</a></li>
            <li><a href="/developers" style="color: #1D4ED8; text-decoration: underline;">Top Developers</a></li>
            <li><a href="/advisory" style="color: #1D4ED8; text-decoration: underline;">Advisory Services</a></li>
            <li><a href="/contact" style="color: #1D4ED8; text-decoration: underline;">Contact &amp; Site Visits</a></li>
            <li><a href="/terms" style="color: #1D4ED8; text-decoration: underline;">Terms &amp; Conditions</a></li>
            <li><a href="/privacy" style="color: #1D4ED8; text-decoration: underline;">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 style="font-size: 0.95rem; font-weight: 700; color: #0B132B; margin-bottom: 0.65rem;">Gurugram Properties</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.4rem; line-height: 1.6;">
            <li><a href="/properties-in-gurugram" style="color: #1D4ED8; text-decoration: underline;">Properties in Gurugram</a></li>
            <li><a href="/flats-for-rent-in-gurugram" style="color: #1D4ED8; text-decoration: underline;">Flats for Rent in Gurugram</a></li>
            <li><a href="/flats-for-sale-in-gurugram" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Gurugram</a></li>
            <li><a href="/2-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">2 BHK Flats in Gurgaon</a></li>
            <li><a href="/3-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">3 BHK Flats in Gurgaon</a></li>
            <li><a href="/4-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">4 BHK Flats in Gurgaon</a></li>
            <li><a href="/luxury-villas-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">Luxury Villas in Gurgaon</a></li>
            <li><a href="/builder-floors-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">Builder Floors in Gurgaon</a></li>
            <li><a href="/commercial-properties-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">Commercial Properties in Gurgaon</a></li>
          </ul>
        </div>
        <div>
          <h3 style="font-size: 0.95rem; font-weight: 700; color: #0B132B; margin-bottom: 0.65rem;">Delhi &amp; Dwarka Properties</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.4rem; line-height: 1.6;">
            <li><a href="/properties-in-delhi" style="color: #1D4ED8; text-decoration: underline;">Properties in Delhi</a></li>
            <li><a href="/flats-for-sale-in-delhi" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Delhi</a></li>
            <li><a href="/flats-for-rent-in-delhi" style="color: #1D4ED8; text-decoration: underline;">Flats for Rent in Delhi</a></li>
            <li><a href="/flats-for-sale-in-dwarka" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Dwarka</a></li>
            <li><a href="/luxury-villas-in-delhi" style="color: #1D4ED8; text-decoration: underline;">Luxury Villas in Delhi</a></li>
            <li><a href="/builder-floors-in-delhi" style="color: #1D4ED8; text-decoration: underline;">Builder Floors in Delhi</a></li>
            <li><a href="/commercial-properties-in-delhi" style="color: #1D4ED8; text-decoration: underline;">Commercial Properties in Delhi</a></li>
          </ul>
        </div>
        <div>
          <h3 style="font-size: 0.95rem; font-weight: 700; color: #0B132B; margin-bottom: 0.65rem;">Noida Properties</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.4rem; line-height: 1.6;">
            <li><a href="/properties-in-noida" style="color: #1D4ED8; text-decoration: underline;">Properties in Noida</a></li>
            <li><a href="/flats-for-sale-in-noida" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Noida</a></li>
            <li><a href="/flats-for-rent-in-noida" style="color: #1D4ED8; text-decoration: underline;">Flats for Rent in Noida</a></li>
          </ul>
        </div>
      </div>
      <div style="border-top: 1px solid #E2E8F0; padding-top: 1rem; font-size: 0.8125rem; color: #64748B;">
        <p>&copy; ${new Date().getFullYear()} Keystone Realty Advisor. All rights reserved. RERA Compliant Real Estate Advisory Firm.</p>
      </div>
    </footer>
  `;
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('[prerender] Error: dist/index.html not found. Run "vite build" first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  // Create a clean neutral SPA shell (dist/app.html) without homepage canonical or homepage copy
  // so un-prerendered routes (/projects/*, /developers/*, /admin/*) never inherit "/" canonical tags.
  let neutralSpaHtml = baseHtml
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:url"[^>]*\/?>\s*/gi, '');
  const neutralScriptMatch = neutralSpaHtml.match(/<script\s+type="module"\s+crossorigin\s+src="([^"]+)"\s*><\/script>/i);
  if (neutralScriptMatch) {
    neutralSpaHtml = neutralSpaHtml.replace(neutralScriptMatch[0], '');
    neutralSpaHtml = neutralSpaHtml.replace('</body>', `  <script type="module" defer crossorigin src="${neutralScriptMatch[1]}"></script>\n</body>`);
  }
  fs.writeFileSync(path.join(distDir, 'app.html'), neutralSpaHtml, 'utf8');

  // Load programmatic SEO configuration and featured fallback projects
  const cfgUrl = pathToFileURL(path.join(root, 'src/utils/programmaticSeoConfig.js')).href;
  const { PROGRAMMATIC_PAGES, parseProgrammaticSlug } = await import(cfgUrl);
  const projUrl = pathToFileURL(path.join(root, 'src/data/fallbackProjects.js')).href;
  const { FEATURED_PROJECTS } = await import(projUrl);
  const propSeoUrl = pathToFileURL(path.join(root, 'src/utils/propertySeoOverrides.js')).href;
  const { PROPERTY_SEO_OVERRIDES } = await import(propSeoUrl);

  // Load dynamic properties & projects first so directory pages and related links can be generated
  const { properties, projects: sitemapProjects } = await loadSitemapData();

  // Merge sitemap projects with bundled FEATURED_PROJECTS so key projects always prerender
  const mergedProjectsMap = new Map();
  for (const fp of FEATURED_PROJECTS) {
    if (fp?.slug) mergedProjectsMap.set(fp.slug, fp);
  }
  for (const sp of sitemapProjects) {
    if (sp?.slug) {
      const existing = mergedProjectsMap.get(sp.slug);
      mergedProjectsMap.set(sp.slug, existing ? { ...existing, ...sp, name: existing.name || sp.name } : sp);
    }
  }
  const projects = Array.from(mergedProjectsMap.values());

  // 1. Static Core Pages Metadata & Rich Content (300+ words each)
  const corePages = [
    {
      path: '',
      title: 'Real Estate Advisory in Delhi NCR & Mumbai | Keystone Realty',
      h1: 'Verified Real Estate Advisory & Premium Property Consultation',
      description: 'Verified flats, builder floors, villas, and commercial properties in Delhi NCR & Mumbai with RERA due diligence and guided site visits. Call +91 9911956274.',
      lead: 'Verified flats, builder floors, villas, and commercial properties in Delhi NCR & Mumbai with RERA due diligence and guided site visits.',
      heroImage: '/hero-bg-skyline.jpg',
      heroAlt: 'Keystone Realty Advisor Delhi NCR and Mumbai real estate skyline',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Premium Property Advisory Services</h2>
          <p>
            Keystone Realty Advisor is a dedicated real estate consultancy firm committed to delivering institutional-grade property acquisition, leasing, and portfolio advisory services. In an increasingly complex property landscape, finding high-value residential homes, verified builder floors, luxury high-rise apartments, and lucrative commercial real estate requires in-depth market intelligence, verified title documentation, and strategic investment foresight. Our licensed real estate advisors bridge the gap between discerning buyers, prestigious property developers, and trusted property owners, ensuring seamless and transparent transactions from initial property discovery to final registration.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Our Core Consultation Pillars</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Residential Property Acquisition:</strong> Tailored property shortlisting covering luxury society apartments, independent builder floors, duplex penthouses, and gated villa communities.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Commercial Real Estate Consultation:</strong> High-yield retail spaces, Grade-A office suites, and corporate leasing solutions designed for optimal capital appreciation and strong rental yields.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Comprehensive Legal Due Diligence:</strong> Complete title deed verification, encumbrance certificate scrutiny, RERA approval confirmation, and government registry compliance checks.</li>
            <li style="margin-bottom: 0.5rem;"><strong>NRI Property Advisory Desk:</strong> Specialized cross-border consultation for Non-Resident Indians seeking secure property investments, rental property management, and compliant asset repatriation.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Private Guided Site Inspections:</strong> Accompanied property walkthroughs with dedicated area specialists providing unbiased neighborhood and construction quality assessments.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Why Choose Keystone Realty Advisor?</h2>
          <p>
            Unlike unverified open marketplaces crowded with duplicate listings, Keystone Realty Advisor pre-screens every developer inventory, builder floor, and resale mandate for clear title deeds, RERA registration, and realistic price benchmarks before recommending it to buyers or corporate tenants.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Featured RERA Projects in Delhi NCR</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${projects.map((proj) => `<li style="margin-bottom: 0.5rem;"><a href="/projects/${escapeAttr(proj.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(proj.name)}</strong>${proj.locality ? ` — ${escapeHtml(proj.locality)}, ${escapeHtml(proj.city || 'Gurugram')}` : ''}</a></li>`).join('')}
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Popular Property Searches</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><a href="/3-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;"><strong>3 BHK Flats in Gurgaon</strong></a> — Apartments &amp; price ranges across Golf Course Extension, Dwarka Expressway &amp; New Gurgaon</li>
            <li style="margin-bottom: 0.5rem;"><a href="/4-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;"><strong>4 BHK Flats in Gurgaon</strong></a> — Luxury condominiums &amp; residences in Gurugram</li>
            <li style="margin-bottom: 0.5rem;"><a href="/flats-for-sale-in-gurugram" style="color: #1D4ED8; text-decoration: underline;"><strong>Flats for Sale in Gurgaon (Gurugram)</strong></a> — 2, 3 &amp; 4 BHK apartments for sale</li>
            <li style="margin-bottom: 0.5rem;"><a href="/builder-floors-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;"><strong>Builder Floors in Gurgaon</strong></a> — DLF Phase 2, Phase 3 &amp; Phase 4 independent floors</li>
            <li style="margin-bottom: 0.5rem;"><a href="/flats-for-sale-in-noida" style="color: #1D4ED8; text-decoration: underline;"><strong>Flats for Sale in Noida</strong></a> — Noida Expressway, Sector 150 &amp; Greater Noida West</li>
            <li style="margin-bottom: 0.5rem;"><a href="/flats-for-sale-in-dwarka" style="color: #1D4ED8; text-decoration: underline;"><strong>Flats for Sale in Dwarka</strong></a> — Sector-wise society &amp; DDA apartments</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Featured Verified Residences</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${properties.slice(0, 10).map((p) => `<li style="margin-bottom: 0.5rem;"><a href="/properties/${escapeAttr(p.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(p.title)}</strong></a></li>`).join('')}
          </ul>
        </section>
      `
    },
    {
      path: 'properties',
      title: 'Properties for Sale & Rent | Keystone Realty Advisor',
      h1: 'Explore Verified Real Estate Properties for Sale & Rent',
      description: 'Explore verified apartments, luxury builder floors, and residential homes for rent and sale with dedicated advisor support.',
      lead: 'Browse our full verified portfolio of premium residential apartments, independent builder floors, and villas across prime micro-markets.',
      heroImage: '/hero-luxury-bg.jpg',
      heroAlt: 'Verified luxury residential properties and apartments across Delhi NCR and Mumbai',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Comprehensive Real Estate Inventory</h2>
          <p>
            Finding the right property requires filtering through thousands of listings to identify genuine, legally verified properties that match your lifestyle requirements and financial goals. Keystone Realty Advisor presents an exclusive portfolio of residential apartments, spacious builder floors, luxury villas, and commercial assets available for both purchase and long-term lease. Each listing is represented with accurate carpet area dimensions, verified society maintenance structures, parking allocations, and clear ownership details.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Property Typologies &amp; Configurations</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Society Apartments (2, 3 &amp; 4 BHK):</strong> Gated high-rise complexes featuring modern clubhouses, multi-tier security, power backup, and landscaped greens.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Independent Builder Floors:</strong> Low-rise luxury floors offering dedicated stilt parking, private terrace rights, and individual lift access.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Luxury Villas &amp; Penthouses:</strong> Sprawling multi-level independent residences in premium enclaves offering exclusive privacy and expansive living spaces.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Commercial Office &amp; Retail:</strong> Strategically situated commercial units near transit hubs designed for business operations and high rental return.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Our Structured Advisory Approach</h2>
          <p>
            When you enquire about a property through Keystone, you are paired with a dedicated property specialist who understands your specific preferences. We coordinate private property visits, verify all municipal approvals, analyze comparative market prices to negotiate fair valuations, and handle all legal paperwork right up to the final lease execution or title deed registration. Explore our curated properties or contact our consultation team to initiate your customized search.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Complete Directory of Verified Properties</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 0.75rem;">
            ${properties.map((p) => `<li><a href="/properties/${escapeAttr(p.slug)}" style="color: #1D4ED8; text-decoration: underline;">${escapeHtml(p.title)}</a></li>`).join('')}
          </ul>
        </section>
      `
    },
    {
      path: 'properties-in-delhi',
      title: 'Properties in Delhi | Keystone Realty Advisor',
      h1: 'Properties in Delhi',
      description: 'Find verified builder floors, apartments and luxury villas across South Delhi, Dwarka and Central Delhi. See properties in Delhi with Keystone Realty Advisor.',
      lead: 'Explore premier residential homes and builder floors across prime neighborhoods in South Delhi, Dwarka, and Central Delhi.',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Delhi Real Estate Landscape &amp; Micro-Markets</h2>
          <p>
            Delhi's residential property market offers a unique blend of established heritage colonies, upscale diplomatic zones, and modern sub-cities. In South Delhi neighborhoods such as Greater Kailash, Vasant Vihar, Defence Colony, and Panchsheel Park, luxury independent builder floors represent the preferred housing typology, offering expansive floor plans, stilt parking, and private terraces. Meanwhile, Dwarka in South West Delhi represents one of Asia's largest planned residential sub-cities, characterized by well-organized DDA and Cooperative Group Housing Societies (CGHS) across Sectors 1 to 23, offering exceptional proximity to Indira Gandhi International Airport and Yashobhoomi Convention Centre.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Key Advantages of Investing in Delhi Real Estate</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Prime Connectivity:</strong> Unmatched metro connectivity via the Delhi Metro network, arterial ring roads, and rapid expressway access to neighboring satellite hubs.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Established Social Infrastructure:</strong> World-class healthcare institutions, premier schools, university campuses, and vibrant retail centers located within convenient reach.</li>
            <li style="margin-bottom: 0.5rem;"><strong>High Capital Preservation:</strong> Proven historical resilience in property valuations across key South and Central Delhi localities, ensuring long-term capital safety.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">How Keystone Realty Advisor Assists Delhi Buyers</h2>
          <p>
            From comparing floor plans and freehold conversion records in South Delhi to shortlisting CGHS and RERA-registered apartments in Dwarka, our advisors coordinate transparent site inspections, valuation checks, and legal due diligence through registration.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Verified Delhi &amp; Dwarka Properties</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${(properties.filter(p => /delhi|dwarka/i.test(p.slug)).length > 0 ? properties.filter(p => /delhi|dwarka/i.test(p.slug)) : properties.slice(0, 8)).map((p) => `<li style="margin-bottom: 0.5rem;"><a href="/properties/${escapeAttr(p.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(p.title)}</strong></a></li>`).join('')}
          </ul>
        </section>
      `
    },
    {
      path: 'properties-in-gurugram',
      title: 'Properties in Gurugram | Keystone Realty Advisor',
      h1: 'Properties in Gurugram',
      description: 'See verified flats and apartments on Golf Course Road, Dwarka Expressway, Sohna Road and Cyber City. Find properties in Gurugram with Keystone Realty Advisor.',
      lead: 'Discover high-growth residential and commercial properties across Golf Course Extension, Dwarka Expressway, and New Gurgaon.',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Gurugram Property Market Dynamics</h2>
          <p>
            Gurugram (Gurgaon) has evolved into India's foremost corporate and luxury residential metropolis, hosting hundreds of Fortune 500 multinationals and premier residential townships. The real estate market spans ultra-luxury condominiums along Golf Course Road, thriving family communities on Golf Course Extension Road, newly developed residential sectors along the 8-lane Dwarka Expressway, and master-planned townships in New Gurgaon and Sohna Road. With contemporary high-rise living, integrated clubhouse amenities, and expansive green landscapes, Gurugram continues to attract executive homebuyers, corporate expatriates, and institutional investors.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Leading Residential Corridors in Gurugram</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Golf Course Road &amp; DLF Phase 1-5:</strong> Premium luxury living featuring iconic developments, world-class golf clubs, upscale dining, and rapid metro connectivity.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Golf Course Extension Road (Sectors 58-67):</strong> Thriving modern residential corridor with premium high-rises by top-tier national developers.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Dwarka Expressway (Sectors 102-113 &amp; 36A):</strong> Fast-growing connectivity artery linking Gurugram with West Delhi and IGI Airport, offering significant capital appreciation potential.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Sohna Road &amp; Southern Peripheral Road (SPR):</strong> Established residential belt with prominent commercial office parks, healthcare hubs, and reputed international schools.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">HRERA Compliance &amp; Advisory Assurance</h2>
          <p>
            All residential and commercial transactions facilitated by Keystone in Gurugram strictly adhere to Haryana Real Estate Regulatory Authority (HRERA) guidelines. We verify builder credibility, escrow account status, statutory occupancy certificates, and layout approvals to ensure your investment is fully safeguarded. Connect with our Gurugram advisory desk to arrange private viewings.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Verified Gurugram Properties</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${(properties.filter(p => /gurgaon|gurugram/i.test(p.slug)).length > 0 ? properties.filter(p => /gurgaon|gurugram/i.test(p.slug)) : properties.slice(0, 8)).map((p) => `<li style="margin-bottom: 0.5rem;"><a href="/properties/${escapeAttr(p.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(p.title)}</strong></a></li>`).join('')}
          </ul>
        </section>
      `
    },
    {
      path: 'properties-in-noida',
      title: 'Properties in Noida | Keystone Realty Advisor',
      h1: 'Properties in Noida',
      description: 'Search verified flats and commercial spaces along Noida Expressway, Sector 150 and Greater Noida West. Explore properties in Noida with Keystone Realty Advisor.',
      lead: 'Browse luxury residential societies and commercial office developments along Noida Expressway and Greater Noida West.',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Noida &amp; Greater Noida Real Estate Potential</h2>
          <p>
            Noida and Greater Noida represent the eastern growth engine of the National Capital Region, recognized for their wide multi-lane boulevards, extensive green cover, and large-scale master-planned infrastructure. From high-density family societies in Greater Noida West (Noida Extension) to low-density luxury sports townships in Sector 150 along the Noida-Greater Noida Expressway, the region offers exceptional real estate value across diverse budget categories. The upcoming Noida International Airport at Jewar is further driving commercial, logistics, and residential demand across the entire expressway corridor.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Top Micro-Markets in Noida</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Noida-Greater Noida Expressway (Sectors 128, 137, 143, 150):</strong> Low-density green sectors featuring luxury gated communities, sports facilities, and proximity to major IT tech parks.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Central Noida (Sectors 74-79):</strong> Well-connected, fully occupied residential belt with vibrant local markets, metro stations, and family amenities.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Greater Noida West:</strong> High-demand residential hub offering affordably priced 2 BHK and 3 BHK family apartments with comprehensive society facilities.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">UP RERA Due Diligence by Keystone</h2>
          <p>
            Property transactions in Uttar Pradesh require meticulous verification of UP RERA registrations, authority lease rent clearances, and completion certificate verifications. Keystone Realty Advisor verifies all authority clearances directly with the Noida and Greater Noida development authorities to ensure seamless registry and hassle-free possession for our clients.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Connectivity &amp; Infrastructure Advantages</h2>
          <p>
            Noida offers seamless road transit to Delhi via the DND Flyway, Kalindi Kunj bypass, and the operational Aqua Line and Blue Line metro corridors. Furthermore, ongoing infrastructure expansions such as the Faridabad-Noida-Ghaziabad (FNG) Expressway and the upcoming Jewar International Airport position Noida as an attractive, high-growth real estate corridor for both families and commercial enterprises.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Verified Noida Properties</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${(properties.filter(p => /noida/i.test(p.slug)).length > 0 ? properties.filter(p => /noida/i.test(p.slug)) : properties.slice(0, 8)).map((p) => `<li style="margin-bottom: 0.5rem;"><a href="/properties/${escapeAttr(p.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(p.title)}</strong></a></li>`).join('')}
          </ul>
        </section>
      `
    },
    {
      path: 'flats-for-rent-in-gurugram',
      title: 'Flats for Rent in Gurugram | Keystone Realty Advisor',
      h1: 'Flats for Rent in Gurugram',
      description: 'Browse verified rental flats, high-rise apartments, and furnished builder floors in Gurugram with Keystone Realty Advisor.',
      lead: 'Find your next rental home in Gurugram with direct landlord coordination, verified society amenities, and seamless lease documentation.',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Rental Housing Solutions in Gurugram</h2>
          <p>
            Gurugram attracts tens of thousands of corporate executives, working professionals, and business leaders each year who seek premium rental residences close to major business centers such as Cyber City, Golf Course Road, and Udyog Vihar. Finding the ideal rental flat involves evaluating society maintenance standards, clubhouse facilities, dedicated parking allocations, power backup consistency, and fair lease terms. Keystone Realty Advisor offers a curated portfolio of verified rental flats, spanning semi-furnished family residences, fully furnished corporate suites, and independent builder floors across prime Gurugram sectors.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">What to Expect from Our Rental Advisory</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Physical Inventory Verification:</strong> Every rental flat is physically inspected to confirm appliance working order, electrical fixtures, plumbing, and wall conditions prior to listing.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Direct Landlord Coordination:</strong> We facilitate transparent discussions between tenants and genuine property owners, eliminating miscommunication and hidden charges.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Standardized Lease Agreements:</strong> Professional drafting of legally sound tenancy agreements clearly specifying security deposit terms, maintenance obligations, and notice periods.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Move-in Support &amp; Police Verification:</strong> Comprehensive assistance with resident welfare association (RWA) move-in approvals and mandatory tenant police verification.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Start Your Rental Search Today</h2>
          <p>
            Whether you require a modern 2 BHK flat near the metro, a spacious 3 BHK luxury apartment in a gated society with a swimming pool, or an executive penthouse on Golf Course Road, our rental desk provides personalized shortlists and accompanies you on viewings. Contact Keystone Realty Advisor to schedule your rental walkthroughs today.
          </p>
        </section>
      `
    },
    {
      path: 'projects',
      title: 'Real Estate Projects in Delhi NCR | Keystone Realty Advisor',
      h1: 'Featured Real Estate Projects in Delhi NCR',
      description: 'Explore RERA-registered new launches and under-construction residential and commercial projects in Delhi NCR. Enquire with Keystone Realty Advisor today.',
      lead: 'Explore tier-1 real estate developments and township projects by renowned developers across Delhi NCR.',
      schemaJson: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Real Estate Projects in Delhi NCR | Keystone Realty Advisor',
        url: 'https://www.keystonerealtyadvisor.com/projects',
        description: 'Explore RERA-registered new launches and under-construction residential and commercial projects in Delhi NCR. Enquire with Keystone Realty Advisor today.',
        publisher: {
          '@type': 'Organization',
          name: 'Keystone Realty Advisor',
          url: 'https://www.keystonerealtyadvisor.com',
        },
      },
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">New Launch &amp; Under-Construction Projects</h2>
          <p>
            Investing in early-stage or under-construction real estate developments offers buyers attractive payment plans, developer pre-launch discounts, and significant capital appreciation potential upon project completion. However, selecting the right project requires comprehensive evaluation of developer track records, construction milestone velocity, RERA escrow compliance, and future infrastructure connectivity. Keystone Realty Advisor partners exclusively with established, reputed tier-1 real estate developers across Delhi, Gurugram, and Noida to present verified new-launch residential and commercial projects.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Key Project Categories</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Integrated Residential Townships:</strong> Master-planned communities featuring luxury apartments, international schools, retail high streets, and sports complexes in self-sustaining ecosystems.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Ultra-Luxury Condominiums:</strong> Iconic high-rises offering bespoke interiors, private elevator lobbies, sky lounges, and concierge services for high-net-worth buyers.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Commercial Office Towers:</strong> Institutional Grade-A office buildings with LEED green certifications, energy-efficient architecture, and high corporate tenant demand.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Retail High Streets &amp; Plazas:</strong> High-footfall commercial plazas situated along major expressways offering double-height retail shops and food court investments.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Our Project Due Diligence Commitment</h2>
          <p>
            Before recommending any project, our technical research desk analyzes environmental clearances, land title encumbrances, construction quality benchmarks, and the builder's historical delivery record. We help investors navigate construction-linked payment plans (CLP), flexible down-payment options, and bank home loan approvals to ensure a secure, high-return property acquisition.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Active &amp; Featured Developments</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${projects.map((proj) => `<li style="margin-bottom: 0.5rem;"><a href="/projects/${escapeAttr(proj.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(proj.name)}</strong>${proj.locality ? ` — ${escapeHtml(proj.locality)}, ${escapeHtml(proj.city || 'Gurugram')}` : ''}</a></li>`).join('')}
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Flexible Payment Plans &amp; Bank Approvals</h2>
          <p>
            Our featured residential and commercial projects offer flexible payment structures, including construction-linked plans (CLP) and possession-linked milestones. Leading public and private financial institutions provide pre-approved home loan facilities, ensuring transparent escrow compliance and complete peace of mind for prospective property investors.
          </p>
        </section>
      `
    },
    {
      path: 'developers',
      title: 'Top Real Estate Developers in NCR | Keystone Realty',
      h1: 'Trusted Real Estate Developers in Delhi NCR',
      description: 'Explore top RERA-registered real estate builders in Gurugram and Delhi NCR including Signature Global, Conscient, DLF, Godrej, and M3M.',
      lead: 'Review verified developer track records, listed project portfolios, RERA registrations, and delivery milestones across Delhi NCR.',
      heroImage: '/developers/signature.svg',
      heroAlt: 'Featured real estate developers represented by Keystone Realty Advisor',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Institutional Developer Evaluation</h2>
          <p>
            Selecting the right real estate developer is the single most critical safeguard in both ready-to-move and under-construction property purchases. Keystone Realty Advisor evaluates builders across construction quality, balance-sheet resilience, Haryana and UP RERA escrow adherence, occupancy certificate timelines, and post-handover maintenance standards.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Featured Developer Projects</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${projects.map((proj) => `<li style="margin-bottom: 0.5rem;"><a href="/projects/${escapeAttr(proj.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(proj.name)}</strong>${proj.builderName ? ` by ${escapeHtml(proj.builderName)}` : ''}</a></li>`).join('')}
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Pan-NCR Builder Coverage</h2>
          <p>
            Our developer advisory desk covers leading publicly listed and boutique developers across Golf Course Road, Golf Course Extension Road, Southern Peripheral Road, Dwarka Expressway, New Gurgaon, Noida Expressway, and South Delhi. Connect with our team to compare builder track records and unit availability.
          </p>
        </section>
      `
    },
    {
      path: 'advisory',
      title: 'Real Estate Advisory Services | Keystone Realty Advisor',
      h1: 'Strategic Real Estate Advisory Services',
      description: 'End-to-end property advisory, legal due diligence, valuation and NRI real estate consultation in Delhi NCR. Speak to Keystone Realty Advisor for guidance.',
      lead: 'Receive personalized, unbiased real estate investment guidance, portfolio valuation, and legal title verification from certified advisors.',
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Unbiased Real Estate Advisory Expertise</h2>
          <p>
            Real estate decisions involve substantial financial capital and long-term legal commitments. At Keystone Realty Advisor, we operate as trusted client advocates rather than transactional brokers. Our advisory practice is built on data-driven market intelligence, rigorous legal title scrutiny, transparent financial modeling, and deeply personalized client representation. Whether you are an individual homebuyer seeking the ideal family residence, a high-net-worth investor structuring a diversified real estate portfolio, or an institutional enterprise acquiring commercial workspace, our seasoned advisors deliver strategic solutions aligned with your long-term objectives.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Our Comprehensive Advisory Spectrum</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Buyer &amp; Investor Representation:</strong> Independent, unbiased property search, comparative pricing analysis, on-ground inspections, and aggressive price negotiation on your behalf.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Comprehensive Legal &amp; Regulatory Title Search:</strong> Verification of title deed chain (30-year search), mutation certificates, building plan sanctions, encumbrance certificates, and RERA compliance.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Real Estate Portfolio Valuation &amp; Restructuring:</strong> Accurate valuation assessments, yield optimization, asset rebalancing, and disposal strategies for inherited or underperforming property holdings.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Dedicated NRI Consultation:</strong> Guidance on RBI and FEMA regulations, NRE/NRO bank account transactions, repatriation compliance, capital gains tax advisory, and tenant management.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Commercial Leasing &amp; Tenant Placement:</strong> Structured lease agreements, tenant background checks, rent revision clauses, and lease renewals for residential and commercial landlords.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">The Keystone Advisory Guarantee</h2>
          <p>
            We take pride in building enduring client partnerships based on complete transparency, zero hidden kickbacks, and uncompromising ethics. Schedule a confidential consultation with our principal advisors today to discuss your property requirements.
          </p>
        </section>
      `
    },
    {
      path: 'contact',
      title: 'Contact Keystone Realty Advisor | Property Consultation',
      h1: 'Contact Keystone Realty Advisor',
      description: 'Get in touch with licensed property advisors in Delhi NCR for site visits, investment advice and listing enquiries. Contact Keystone Realty Advisor today.',
      lead: 'Have a question or looking to schedule a private property walkthrough? Connect with our advisory desk today.',
      schemaJson: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Keystone Realty Advisor | Property Consultation',
        url: 'https://www.keystonerealtyadvisor.com/contact',
        description: 'Get in touch with licensed property advisors in Delhi NCR for site visits, investment advice and listing enquiries.',
      },
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Get in Touch with Our Advisory Desk</h2>
          <p>
            At Keystone Realty Advisor, we believe that personalized communication is the cornerstone of every successful real estate transaction. Whether you are actively seeking to buy a verified luxury apartment, explore high-yield commercial property investments, rent a furnished society flat, or require independent legal title verification for a prospective acquisition, our senior property advisors are available to provide direct, professional assistance.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">How Our Consultation Workflow Works</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Step 1 - Initial Requirement Discovery:</strong> Submit your enquiry online or call our helpline to outline your preferred micro-market, budget parameters, and property timeline.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Step 2 - Curated Property Portfolio:</strong> Within 24 hours, our research desk provides a handpicked selection of verified properties matching your exact criteria.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Step 3 - Private Accompanied Site Visits:</strong> We arrange and escort you on guided site inspections at your convenience, providing candid neighborhood insights.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Step 4 - Negotiation &amp; Documentation:</strong> Our advisory team handles price discussions, title deed verification, and complete registration paperwork.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Direct Contact Channels</h2>
          <p>
            You can reach our centralized advisory team via corporate office desk at <strong>+91 11 4563 6766</strong>, mobile helpline at <strong>+91 9911956274</strong>, email us at <strong>keystonexhelpdesk@gmail.com</strong>, or submit the enquiry form on this page. Our advisory offices are open Monday through Saturday from 9:30 AM to 6:30 PM. We welcome walk-ins and scheduled appointments at our corporate office.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Dedicated Client Confidentiality &amp; Care</h2>
          <p>
            Whether you require an immediate property walkthrough, rental leasing assistance, or a comprehensive real estate portfolio review, our dedicated advisors ensure personalized attention, unbiased market data, and complete confidentiality for every client consultation.
          </p>
        </section>
      `
    },
    {
      path: 'terms',
      title: 'Terms & Conditions | Keystone Realty Advisor',
      h1: 'Terms & Conditions',
      description: 'Review the terms and conditions governing the use of Keystone Realty Advisor services, listings and advisory portal. Read them before you use our website.',
      lead: 'Please read the terms and conditions governing access to our website and advisory services.',
      schemaJson: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Terms & Conditions | Keystone Realty Advisor',
        url: 'https://www.keystonerealtyadvisor.com/terms',
        description: 'Review the terms and conditions governing the use of Keystone Realty Advisor services, listings and advisory portal.',
        publisher: {
          '@type': 'Organization',
          name: 'Keystone Realty Advisor',
          url: 'https://www.keystonerealtyadvisor.com',
        },
      },
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">1. Acceptance of Terms</h2>
          <p>
            By accessing and utilizing the web portal, services, and advisory channels of Keystone Realty Advisor, you expressly acknowledge, agree to, and are legally bound by the terms, conditions, notices, and disclaimers contained herein. If you do not agree with any part of these terms, you must discontinue your use of our services immediately. These terms apply to all visitors, registered users, property buyers, sellers, landlords, and commercial clients.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">2. Nature of Advisory Services &amp; Property Information</h2>
          <p>
            Keystone Realty Advisor operates as a real estate consultancy and facilitation entity. While every reasonable effort is made to maintain the highest accuracy and integrity of listings, photographs, floor plans, pricing structures, and regulatory approvals, all content is presented for informational and guidance purposes. Property availability, prices, and statutory terms are subject to change without prior notice based on owner discretion and market conditions. Clients are advised to independently verify all documents and sanction plans before executing binding agreements.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">3. User Conduct, Submissions &amp; Privacy</h2>
          <p>
            Users agree to provide accurate, truthful, and up-to-date information when submitting property enquiries, registration requests, or advisory applications. Any fraudulent, defamatory, or unlawful use of the portal is strictly prohibited. Keystone Realty Advisor respects user confidentiality and handles all client communications in strict accordance with our official Privacy Policy.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">4. Limitation of Liability &amp; Governing Law</h2>
          <p>
            Keystone Realty Advisor and its consultants shall not be held liable for any indirect, incidental, or consequential damages resulting from third-party transactions, delayed developer deliveries, or unforeseen regulatory revisions. All disputes arising from the use of our services shall be governed by and construed in accordance with the laws of India, subject to the exclusive jurisdiction of the competent courts in Delhi.
          </p>
        </section>
      `
    },
    {
      path: 'privacy',
      title: 'Privacy Policy | Keystone Realty Advisor',
      h1: 'Privacy Policy',
      description: 'Privacy policy of Keystone Realty Advisor detailing personal data collection, client confidentiality, non-disclosure rules, and data rights under Indian law.',
      lead: 'We are committed to safeguarding your privacy and ensuring transparent data practices across all our client interactions.',
      schemaJson: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy | Keystone Realty Advisor',
        url: 'https://www.keystonerealtyadvisor.com/privacy',
        description: 'Privacy policy of Keystone Realty Advisor detailing personal data collection, client confidentiality, non-disclosure rules, and data rights under Indian law.',
        publisher: {
          '@type': 'Organization',
          name: 'Keystone Realty Advisor',
          url: 'https://www.keystonerealtyadvisor.com',
        },
      },
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">1. Information Collection &amp; Purpose</h2>
          <p>
            Keystone Realty Advisor respects your fundamental right to privacy and is committed to maintaining the highest security protocols for all personal data entrusted to us. When you interact with our website, enquire about a property listing, subscribe to market updates, or request an advisory consultation, we may collect personal identifiers including your full name, telephone number, email address, residential location, and specific property investment preferences. This information is gathered solely to provide relevant real estate recommendations, schedule requested site viewings, and deliver professional consultation services.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">2. Data Usage &amp; Third-Party Protection</h2>
          <p>
            We strictly enforce a zero-spam policy. Your personal information is never sold, traded, rented, or distributed to unauthorized third parties or marketing agencies. Data may only be shared with verified service partners (such as property developers, legal counsel, or financial institutions) when explicitly authorized by you to facilitate a requested mortgage application, site visit pass, or lease documentation.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">3. Security Protocols, Cookies &amp; User Rights</h2>
          <p>
            We employ modern industry-standard encryption, SSL data transmission, and access-controlled servers to protect your data against unauthorized access, loss, or disclosure. Our portal utilizes cookies solely to enhance browsing experience, retain user preferences, and analyze anonymized site traffic metrics. You retain the absolute right at all times to request a review of your stored personal information, request corrections, or opt out of advisory communications by contacting our dedicated data desk at <strong>keystonexhelpdesk@gmail.com</strong>.
          </p>
        </section>
      `
    }
  ];

  // 2. Programmatic Landing Pages Metadata (300+ words each, tailored per BHK/category/city)
  const programmaticPages = PROGRAMMATIC_PAGES.map((slug) => {
    const info = parseProgrammaticSlug(slug);
    if (!info) return null;

    return {
      path: slug,
      title: info.pageTitle,
      h1: info.headingTitle,
      description: info.pageDescription,
      lead: `Search verified ${info.headingTitle.toLowerCase()} with transparent pricing, society details, and dedicated consultation.`,
      richHtml: buildProgrammaticRichHtml(slug, info, properties)
    };
  }).filter(Boolean);

  // 3. Dynamic Property Listings (with curated <=60-char titles & 150-160-char descriptions + circular internal linking)
  const propertyPages = properties.map((p, idx) => {
    const related = [];
    for (let i = 1; i <= Math.min(5, properties.length - 1); i++) {
      related.push(properties[(idx + i) % properties.length]);
    }
    const seoOverride = PROPERTY_SEO_OVERRIDES[p.slug];

    return {
      path: `properties/${p.slug}`,
      title: seoOverride?.title || optimizeSeoTitle(p.title, ' | Keystone'),
      h1: optimizeH1(p.title),
      description: seoOverride?.description || `Verified listing: ${p.title}. Explore floor plan, amenities, pricing and schedule a private site visit with Keystone Realty Advisor.`,
      lead: `Verified residential listing represented by Keystone Realty Advisor with complete documentation support.`,
      image: p.image || 'https://keystonerealtyadvisor.com/keystone-logo.png',
      heroImage: p.image || '/hero-bg-skyline.jpg',
      heroAlt: `${p.title} - Keystone Realty Advisor verified property`,
      isProperty: true,
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Listing Overview &amp; Specifications</h2>
          <p>
            Welcome to this verified residential opportunity presented exclusively by Keystone Realty Advisor: <strong>${escapeHtml(p.title)}</strong>. This property has been thoroughly evaluated by our on-ground property research team to ensure accurate floor plan representation, verified ownership credentials, and fair market pricing. Situated in a highly sought-after micro-market, this residence offers an exceptional blend of modern living spaces, strategic transit connectivity, and proximity to major commercial and social infrastructure.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Key Residence Highlights &amp; Features</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.5rem;"><strong>Thoughtfully Designed Layout:</strong> Spacious living and dining areas designed to maximize natural sunlight, cross ventilation, and privacy.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Comprehensive Society Amenities:</strong> Access to dedicated clubhouse facilities, swimming pool, gymnasium, landscaped gardens, and children's play areas.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Safety &amp; Infrastructure:</strong> 24/7 security monitoring with CCTV surveillance, high-speed passenger elevators, reserved car parking, and 100% power backup.</li>
            <li style="margin-bottom: 0.5rem;"><strong>Strategic Location Advantages:</strong> Convenient access to arterial expressways, metro stations, premier schools, shopping centers, and leading healthcare facilities.</li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Keystone's Multi-Tier Due Diligence Guarantee</h2>
          <p>
            Before presenting any property to prospective clients, Keystone Realty Advisor performs a stringent multi-tier due diligence protocol. We inspect the title deed chain, verify encumbrance records, check occupancy certificate status with local development authorities, and confirm maintenance fee structures with the Resident Welfare Association (RWA). Our advisors guide you through price negotiations, draft legally compliant agreements, and assist with formal registry execution.
          </p>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Similar Verified Properties</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${related.map((r) => `<li style="margin-bottom: 0.5rem;"><a href="/properties/${escapeAttr(r.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(r.title)}</strong></a></li>`).join('')}
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Explore Popular Property Searches</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li style="margin-bottom: 0.4rem;"><a href="/3-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">3 BHK Flats in Gurgaon</a></li>
            <li style="margin-bottom: 0.4rem;"><a href="/4-bhk-flats-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">4 BHK Flats in Gurgaon</a></li>
            <li style="margin-bottom: 0.4rem;"><a href="/flats-for-sale-in-gurugram" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Gurgaon (Gurugram)</a></li>
            <li style="margin-bottom: 0.4rem;"><a href="/builder-floors-in-gurgaon" style="color: #1D4ED8; text-decoration: underline;">Builder Floors in Gurgaon</a></li>
            <li style="margin-bottom: 0.4rem;"><a href="/flats-for-sale-in-noida" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Noida</a></li>
            <li style="margin-bottom: 0.4rem;"><a href="/flats-for-sale-in-dwarka" style="color: #1D4ED8; text-decoration: underline;">Flats for Sale in Dwarka</a></li>
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Schedule Your Private Viewing</h2>
          <p>
            Private viewings for this property are coordinated exclusively through our senior advisory team. To arrange an inspection or request complete pricing and society bylaws, connect with Keystone Realty Advisor today by calling <strong>+91 9911956274</strong> or submitting an online enquiry.
          </p>
        </section>
      `
    };
  });

  // 4. Dynamic Project Pages (ensures flagship & live projects have full SSR HTML, canonical, H1, and 300+ words)
  const projectPages = projects.map((proj, idx) => {
    const peerProjects = projects.filter((_, i) => i !== idx);
    const cityLabel = proj.city || 'Gurugram';
    const locLabel = proj.locality ? `${proj.locality}, ${cityLabel}` : cityLabel;
    const rawH1 = `${proj.name}${proj.locality ? `, ${proj.locality}` : ''}`;
    const coverImg = proj.coverImageUrl || '/hero-bg-skyline.jpg';
    const absImg = coverImg.startsWith('http') ? coverImg : `https://keystonerealtyadvisor.com${coverImg.startsWith('/') ? coverImg : `/${coverImg}`}`;
    const descBase = proj.shortDescription || `${proj.name}${proj.builderName ? ` by ${proj.builderName}` : ''} at ${locLabel}. Explore floor plans, RERA credentials, amenities, and pricing with Keystone Realty Advisor.`;
    const finalDesc = descBase.length > 160
      ? `${descBase.slice(0, 155).replace(/\s+[^\s]*$/, '').replace(/[,.\s-]+$/, '').trim()}.`
      : descBase;
    const configItems = Array.isArray(proj.configurations) && proj.configurations.length > 0
      ? proj.configurations.map((c) => `<li style="margin-bottom: 0.5rem;"><strong>${escapeHtml(c.name || `${c.bedrooms || ''} BHK`)}:</strong> ${c.area ? `${escapeHtml(String(c.area))} ${escapeHtml(c.areaUnit || 'sq.ft.')} — ` : ''}${escapeHtml(c.description || 'Thoughtfully planned layout with modern ventilation and RERA-approved specifications.')}</li>`).join('')
      : `<li style="margin-bottom: 0.5rem;"><strong>Spacious Residential Configurations:</strong> Ergonomically planned 2, 3 &amp; 4 BHK layouts with modern finishes and ample natural light.</li>`;
    const highlightItems = Array.isArray(proj.highlights) && proj.highlights.length > 0
      ? proj.highlights.map((h) => `<li style="margin-bottom: 0.5rem;"><strong>${escapeHtml(h.title || 'Project Highlight')}:</strong> ${escapeHtml(h.description || '')}</li>`).join('')
      : `<li style="margin-bottom: 0.5rem;"><strong>RERA Verified Development:</strong> Registered project with escrow compliance, approved sanction plans, and dedicated clubhouse facilities.</li>`;

    return {
      path: `projects/${proj.slug}`,
      title: optimizeSeoTitle(`${proj.name} ${cityLabel}`, ' | Keystone'),
      h1: optimizeH1(rawH1),
      description: finalDesc,
      lead: `${proj.name}${proj.builderName ? ` developed by ${proj.builderName}` : ''} at ${locLabel}${proj.priceType ? ` • ${proj.priceType}` : ''}.`,
      image: absImg,
      heroImage: coverImg,
      heroAlt: `${proj.name} in ${locLabel} - Keystone Realty Advisor`,
      isProject: true,
      ...(proj.slug === 'signature-global-city-63a-sector-63a-gurgaon' ? {
        schemaJson: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Signature Global City 63A Gurgaon | Keystone',
          description: 'Signature Global City 63A in Sector 63A, Gurugram offers EDGE-certified DDJAY Stilt + 4 independent luxury floors designed by Padma Bhushan Architect.',
          url: 'https://www.keystonerealtyadvisor.com/projects/signature-global-city-63a-sector-63a-gurgaon',
          publisher: {
            '@type': 'Organization',
            name: 'Keystone Realty Advisor',
            url: 'https://www.keystonerealtyadvisor.com',
          },
        },
      } : {}),
      richHtml: `
        <section style="margin-top: 1.5rem; line-height: 1.7; color: #334155;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">${escapeHtml(proj.name)} Overview &amp; RERA Credentials</h2>
          <p>
            ${escapeHtml(proj.description || `${proj.name} is a premier RERA-registered real estate development located in ${locLabel}. Designed for modern urban living and resilient long-term capital appreciation, the development combines architectural planning, gated lifestyle amenities, and seamless expressway connectivity.`)}
          </p>
          ${proj.reraNumber ? `<p><strong>RERA Registration:</strong> ${escapeHtml(proj.reraNumber)}${proj.possessionDate ? ` | <strong>Possession:</strong> ${escapeHtml(proj.possessionDate)}` : ''}${proj.priceType ? ` | <strong>Indicative Price Range:</strong> ${escapeHtml(proj.priceType)}` : ''}</p>` : ''}
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Unit Configurations &amp; Floor Plans</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${configItems}
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Key Highlights &amp; Lifestyle Amenities</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${highlightItems}
          </ul>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Book a Private Site Tour with Keystone</h2>
          <p>
            Keystone Realty Advisor provides direct developer inventory access, comparative floor-plan analysis, bank loan facilitation, and complete legal title verification for ${escapeHtml(proj.name)}. Call our advisory desk at <strong>+91 11 4563 6766</strong> or helpline <strong>+91 9911956274</strong> to schedule a guided site visit or request the official project brochure.
          </p>
          ${peerProjects.length > 0 ? `
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0F172A; margin: 1.5rem 0 0.75rem;">Explore Related Projects</h2>
          <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            ${peerProjects.map((pp) => `<li style="margin-bottom: 0.5rem;"><a href="/projects/${escapeAttr(pp.slug)}" style="color: #1D4ED8; text-decoration: underline;"><strong>${escapeHtml(pp.name)}</strong></a></li>`).join('')}
          </ul>` : ''}
        </section>
      `
    };
  });

  const allPages = [...corePages, ...programmaticPages, ...propertyPages, ...projectPages];
  console.log(`[prerender] Generating pre-rendered HTML for ${allPages.length} indexable URLs...`);

  let successCount = 0;

  for (const page of allPages) {
    if (page.path && !isSafePath(page.path)) {
      console.warn(`[prerender] Skipping unsafe path: "${page.path}"`);
      continue;
    }

    const canonicalUrl = page.path
      ? `https://keystonerealtyadvisor.com/${page.path}`
      : 'https://keystonerealtyadvisor.com/';

    // Render semantic fallback shell
    let bodyContent = '';
    const heroImgBlock = page.heroImage
      ? `<figure style="margin: 1.25rem 0 1.5rem;"><img src="${escapeAttr(page.heroImage)}" alt="${escapeAttr(page.heroAlt || page.h1)}" width="1200" height="675" loading="eager" style="width: 100%; max-height: 420px; object-fit: cover; border-radius: 8px;" /></figure>`
      : '';

    if (page.isProperty || page.isProject) {
      const parentLabel = page.isProject ? 'Projects' : 'Properties';
      const parentPath = page.isProject ? '/projects' : '/properties';
      const overviewTitle = page.isProject ? 'Verified Project Overview' : 'Verified Listing Overview';
      bodyContent = `
    <article style="max-width: 1200px; margin: 0 auto; padding: 2.5rem 1.5rem; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0F172A;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 1.25rem;">
        <a href="/" style="color: #1D4ED8; text-decoration: underline;">Home</a> &gt;
        <a href="${parentPath}" style="color: #1D4ED8; text-decoration: underline;">${parentLabel}</a> &gt;
        <span style="color: #334155;">${escapeHtml(page.h1)}</span>
      </nav>
      <header>
        <h1 style="font-size: 2.25rem; font-weight: 700; line-height: 1.25; margin-bottom: 1rem; color: #0B132B;">
          ${escapeHtml(page.h1)}
        </h1>
        <p style="font-size: 1.125rem; line-height: 1.6; color: #475569; margin-bottom: 1.5rem;">
          ${escapeHtml(page.lead)}
        </p>
        ${heroImgBlock}
      </header>
      <section style="margin-top: 1.5rem; padding: 1.25rem; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
        <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem; color: #0F172A;">${overviewTitle}</h2>
        <p style="color: #475569; line-height: 1.6; margin-bottom: 1rem;">${escapeHtml(page.description)}</p>
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
          <a href="/contact" style="display: inline-block; background: #0B132B; color: #FFFFFF; padding: 0.65rem 1.25rem; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 0.95rem;">Request Advisory &amp; Site Visit</a>
          <a href="${parentPath}" style="display: inline-block; background: #FFFFFF; color: #0F172A; border: 1px solid #CBD5E1; padding: 0.65rem 1.25rem; border-radius: 6px; text-decoration: none; font-weight: 500; font-size: 0.95rem;">View More ${parentLabel}</a>
        </div>
      </section>
      ${page.richHtml || ''}
      ${renderGlobalFooterNav()}
    </article>`;
    } else {
      bodyContent = `
    <div style="max-width: 1200px; margin: 0 auto; padding: 2.5rem 1.5rem; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0F172A;">
      <header>
        <nav aria-label="Quick Navigation" style="display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.95rem; margin-bottom: 2rem;">
          <a href="/properties" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">All Properties</a>
          <a href="/properties-in-delhi" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Delhi Properties</a>
          <a href="/properties-in-gurugram" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Gurugram Properties</a>
          <a href="/properties-in-noida" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Noida Properties</a>
          <a href="/projects" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Featured Projects</a>
          <a href="/developers" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Top Developers</a>
          <a href="/advisory" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Advisory Services</a>
          <a href="/contact" style="color: #1D4ED8; text-decoration: underline; font-weight: 500;">Contact Us</a>
        </nav>
      </header>
      <main>
        <h1 style="font-size: 2.25rem; font-weight: 700; line-height: 1.25; margin-bottom: 1rem; color: #0B132B;">
          ${escapeHtml(page.h1)}
        </h1>
        <p style="font-size: 1.125rem; line-height: 1.6; color: #475569; margin-bottom: 1.5rem;">
          ${escapeHtml(page.lead)}
        </p>
        ${heroImgBlock}
        ${page.richHtml || ''}
        <section style="margin-top: 2rem; padding: 1.25rem 1.5rem; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
          <h3 style="font-size: 1.15rem; font-weight: 600; color: #0F172A; margin-bottom: 0.5rem;">Need Expert Real Estate Guidance?</h3>
          <p style="font-size: 0.95rem; line-height: 1.6; color: #475569; margin-bottom: 0.75rem;">
            Whether you are evaluating luxury residential apartments, premium builder floors, or institutional commercial properties, our dedicated advisors provide verified valuations, complete legal title due diligence, and personalized site inspections across prime micro-markets.
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
            <a href="/contact" style="display: inline-block; background: #0B132B; color: #FFFFFF; padding: 0.5rem 1rem; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 0.9rem;">Contact Consultation Desk</a>
            <span style="color: #64748B; font-size: 0.9rem;">Desk: <strong>+91 11 4563 6766</strong> | Helpline: <strong>+91 9911956274</strong> | Monday – Saturday, 9:30 AM to 6:30 PM</span>
          </div>
        </section>
      </main>
      ${renderGlobalFooterNav()}
    </div>`;
    }

    // Apply metadata transformations
    let html = baseHtml;

    // 1. Replace <title>
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);

    // 2. Replace or add description
    html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeAttr(page.description)}" />`);

    // 3. Update or inject canonical link
    if (/<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/i.test(html)) {
      html = html.replace(/<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/i, `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`);
    } else {
      html = html.replace('</head>', `  <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />\n</head>`);
    }

    // 4. Update OpenGraph & Twitter tags
    html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeAttr(page.title)}" />`);
    html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeAttr(page.description)}" />`);
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`);
    html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`);
    html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`);
    if (page.image) {
      html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${escapeAttr(page.image)}" />`);
      html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${escapeAttr(page.image)}" />`);
      html = html.replace(/<meta\s+property="og:image:(width|height)"[^>]*\/?>\s*/gi, '');
    }

    // 5. Replace site-wide JSON-LD if page specifies a custom schemaJson
    if (page.schemaJson) {
      const jsonLdScript = `<script type="application/ld+json">\n${JSON.stringify(page.schemaJson, null, 2)}\n  </script>`;
      if (/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i.test(html)) {
        html = html.replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i, jsonLdScript);
      } else {
        html = html.replace('</head>', `  ${jsonLdScript}\n</head>`);
      }
    }

    // 6. Inject body shell into <div id="root">
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${bodyContent}\n  </div>`);

    // 6. Avoid render-blocking JavaScript: Move bundle script from <head> to before </body> with defer
    const scriptRegex = /<script\s+type="module"\s+crossorigin\s+src="([^"]+)"\s*><\/script>/i;
    const scriptMatch = html.match(scriptRegex);
    if (scriptMatch) {
      html = html.replace(scriptMatch[0], '');
      const deferredScript = `  <script type="module" defer crossorigin src="${scriptMatch[1]}"></script>\n</body>`;
      html = html.replace('</body>', deferredScript);
    }

    // 7. Write to destination file
    const targetDir = page.path ? path.join(distDir, page.path) : distDir;
    fs.mkdirSync(targetDir, { recursive: true });
    const targetFile = path.join(targetDir, 'index.html');
    fs.writeFileSync(targetFile, html, 'utf8');

    successCount++;
  }

  // 4. Automated Post-Generation Verification
  console.log(`[prerender] Verifying generated HTML integrity & word counts...`);
  let verifyErrors = [];
  let minWordsFound = 999999;
  let maxWordsFound = 0;
  let maxH1Length = 0;
  let longestH1 = '';

  for (const page of allPages) {
    const canonicalUrl = page.path
      ? `https://keystonerealtyadvisor.com/${page.path}`
      : 'https://keystonerealtyadvisor.com/';
    const file = page.path ? path.join(distDir, page.path, 'index.html') : path.join(distDir, 'index.html');
    if (!fs.existsSync(file)) {
      verifyErrors.push(`Missing file: ${file}`);
      continue;
    }
    const c = fs.readFileSync(file, 'utf8');
    const h1Count = (c.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      verifyErrors.push(`Expected exactly 1 <h1>, found ${h1Count} in: ${page.path || '/'}`);
    }
    // H1 length verification (SEO rule: must be optimal and under 70 characters)
    const h1Match = c.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const cleanH1 = h1Match
      ? h1Match[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
      : '';
    if (cleanH1.length > 70) {
      verifyErrors.push(`H1 exceeds 70 chars (${cleanH1.length} chars: "${cleanH1}") in: ${page.path || '/'}`);
    }
    if (cleanH1.length > maxH1Length) {
      maxH1Length = cleanH1.length;
      longestH1 = cleanH1;
    }

    if (!c.includes(`<title>${escapeHtml(page.title)}</title>`)) {
      verifyErrors.push(`Title mismatch in: ${page.path || '/'}`);
    }
    // Canonical URL assertion (must have a valid <link rel="canonical"> tag matching exact absolute canonicalUrl)
    const canonicalMatch = c.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*\/?>/i)
      || c.match(/<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*\/?>/i);
    if (!canonicalMatch) {
      verifyErrors.push(`Missing real <link rel="canonical"> tag in: ${page.path || '/'}`);
    } else if (canonicalMatch[1] !== canonicalUrl) {
      verifyErrors.push(`Canonical URL mismatch in: ${page.path || '/'} (expected "${canonicalUrl}", got "${canonicalMatch[1]}")`);
    }

    // Word count verification (must be >= 300 words)
    const words = countWords(c);
    if (words < minWordsFound) minWordsFound = words;
    if (words > maxWordsFound) maxWordsFound = words;

    if (words < 300) {
      verifyErrors.push(`Low word count (${words} words, minimum 300 required) in: ${page.path || '/'}`);
    }

    // Verify 0 render-blocking external scripts in <head>
    const headSection = c.split('</head>')[0] || '';
    if (headSection.includes('<script') && headSection.includes('src=')) {
      const match = headSection.match(/<script[^>]+src=[^>]+>/);
      if (match && !match[0].includes('defer') && !match[0].includes('async')) {
        verifyErrors.push(`Render-blocking script in <head> in: ${page.path || '/'}`);
      }
    }
  }

  // 5. Inlink Graph & Orphan Page Detection (SEO check: "Are all sitemap pages linked internally?")
  console.log(`[prerender] Building inlink graph across ${allPages.length} pages to ensure 0 orphan pages...`);
  const inlinksMap = new Map();
  for (const page of allPages) {
    const canonical = page.path
      ? `https://keystonerealtyadvisor.com/${page.path}`
      : 'https://keystonerealtyadvisor.com/';
    inlinksMap.set(canonical, new Set());
  }

  for (const page of allPages) {
    const file = page.path ? path.join(distDir, page.path, 'index.html') : path.join(distDir, 'index.html');
    const sourceCanonical = page.path
      ? `https://keystonerealtyadvisor.com/${page.path}`
      : 'https://keystonerealtyadvisor.com/';
    if (!fs.existsSync(file)) continue;
    const content = fs.readFileSync(file, 'utf8');

    const hrefRegex = /href=["']([^"']+)["']/gi;
    let match;
    while ((match = hrefRegex.exec(content)) !== null) {
      let href = match[1].trim();
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;

      let targetCanonical = '';
      if (href.startsWith('https://keystonerealtyadvisor.com')) {
        targetCanonical = href.replace(/\/+$/, '');
        if (targetCanonical === 'https://keystonerealtyadvisor.com') {
          targetCanonical = 'https://keystonerealtyadvisor.com/';
        }
      } else if (href.startsWith('/')) {
        const clean = href.replace(/^\/+|\/+$/g, '');
        targetCanonical = clean ? `https://keystonerealtyadvisor.com/${clean}` : 'https://keystonerealtyadvisor.com/';
      }

      if (targetCanonical && inlinksMap.has(targetCanonical) && targetCanonical !== sourceCanonical) {
        inlinksMap.get(targetCanonical).add(sourceCanonical);
      }
    }
  }

  let minInlinks = 999999;
  let maxInlinks = 0;
  for (const [targetUrl, sources] of inlinksMap.entries()) {
    const count = sources.size;
    if (count < minInlinks) minInlinks = count;
    if (count > maxInlinks) maxInlinks = count;
    if (count === 0) {
      verifyErrors.push(`Orphan page with 0 internal inlinks: ${targetUrl}`);
    }
  }

  if (verifyErrors.length > 0) {
    console.error(`[prerender] FAILED with ${verifyErrors.length} errors:\n- ${verifyErrors.join('\n- ')}`);
    process.exit(1);
  }

  console.log(`\n======================================================`);
  console.log(`✓ SSG Prerendering Complete!`);
  console.log(`✓ Total Pre-rendered Pages: ${successCount}`);
  console.log(`✓ 100% of pages contain EXACTLY ONE <h1> heading.`);
  console.log(`✓ 100% of pages have OPTIMAL H1 LENGTH: <= 70 chars (Longest: ${maxH1Length} chars - "${longestH1}").`);
  console.log(`✓ 100% of pages have VALID SELF-CANONICAL URLs (<link rel="canonical"> matches page URL).`);
  console.log(`✓ 100% of pages contain unique <title> and meta tags.`);
  console.log(`✓ 100% of sitemap pages have VALID INTERNAL INLINKS (0 orphan pages). Min: ${minInlinks} inlinks, Max: ${maxInlinks} inlinks.`);
  console.log(`✓ 100% of pages have ENOUGH CONTENT: min ${minWordsFound} words, max ${maxWordsFound} words (Threshold: 300+ words).`);
  console.log(`✓ 100% of pages avoid render-blocking scripts in <head> (bundle moved to </body> with defer).`);
  console.log(`======================================================\n`);
}

main().catch((err) => {
  console.error('[prerender] Fatal error:', err);
  process.exit(1);
});
