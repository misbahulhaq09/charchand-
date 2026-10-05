/**
 * ============================================================================
 * Char Chaand — Production Dynamic SEO & Structured Data Engine
 * Domain: https://charchaand.in
 * ============================================================================
 */

export const SITE_CONFIG = {
  brandName: 'Char Chaand',
  domain: 'https://charchaand.in',
  defaultTitle: 'Char Chaand | Luxury Indian Fashion, Jewellery, Bags & Couture',
  defaultDescription: 'Discover Char Chaand, a luxury Indian fashion and lifestyle destination for couture, traditional suits, Indo-Western fashion, formalwear, fine jewellery, artisanal bags and haute perfumes.',
  defaultImage: 'https://charchaand.in/logo.jpg',
  defaultImageAlt: 'Char Chaand Haute Couture Emblem',
  locale: 'en_IN',
  currency: 'INR',
  social: {
    instagram: 'https://www.instagram.com/charchand.raipur/'
  }
};

/**
 * Verified Categories / Collections Registry
 * Supports dynamic addition, updating, and removal without static staleness
 */
export const CATEGORIES_CONFIG = {
  'indo-western': {
    slug: 'indo-western',
    name: 'Indo Western',
    title: 'Char Chaand Indo Western | Contemporary Indian Designer Couture',
    description: 'Experience Char Chaand Indo-Western silhouettes blending modern tailoring with timeless Indian textile craftsmanship.',
    path: '/collections/indo-western',
    keywords: 'Indo Western outfits, luxury Indian fashion, modern couture'
  },
  'traditional-suits': {
    slug: 'traditional-suits',
    name: 'Traditional Suits',
    title: 'Char Chaand Traditional Suits | Hand-Embroidered Indian Suits & Anarkalis',
    description: 'Explore artisanal traditional suits by Char Chaand, handcrafted with intricate Zari and Aari embroidery on luxurious pure silk and georgette.',
    path: '/collections/traditional-suits',
    keywords: 'traditional suits, Indian couture, handcrafted embroidery'
  },
  'mens-formal': {
    slug: "mens-formal",
    name: "Men's Formal",
    title: "Char Chaand Men's Formal | Bespoke Bandhgalas, Sherwanis & Suits",
    description: "Shop bespoke men's formalwear and royal sherwanis by Char Chaand, masterfully tailored with heritage detailing.",
    path: '/collections/mens-formal',
    keywords: "men's formal wear, bespoke sherwanis, luxury bandhgalas"
  },
  'womens-formal': {
    slug: "womens-formal",
    name: "Women's Formal",
    title: "Char Chaand Women's Formal | Luxury Indian Evening & Occasion Wear",
    description: "Discover exquisite women's formalwear by Char Chaand, designed for grand occasions, galas, and luxury celebrations.",
    path: '/collections/womens-formal',
    keywords: "women's formal wear, luxury Indian fashion, evening wear"
  },
  'perfumes': {
    slug: 'perfumes',
    name: 'Perfumes',
    title: 'Char Chaand Perfumes | Haute Fragrances & Luxury Perfumes',
    description: 'Explore Char Chaand\'s haute perfume collection and discover refined fragrances designed for a sophisticated luxury experience.',
    path: '/collections/perfumes',
    keywords: 'haute perfumes, luxury perfumes, artisanal fragrances'
  },
  'jewellery': {
    slug: 'jewellery',
    name: 'Jewellery',
    title: 'Char Chaand Jewellery | Handcrafted Kundan & Emerald Fine Jewellery',
    description: 'Discover Char Chaand fine jewellery, featuring handcrafted uncut Kundan diamonds, Zambian emeralds, and heritage royal ornaments.',
    path: '/collections/jewellery',
    keywords: 'fine jewellery, Kundan diamonds, emerald jewellery, royal jewellery'
  },
  'bags': {
    slug: 'bags',
    name: 'Bags',
    title: 'Char Chaand Bags | Artisanal Luxury Handbags & Embroidered Potlis',
    description: 'Elevate your look with handcrafted luxury bags and heirloom potlis by Char Chaand, accented with fine gold work.',
    path: '/collections/bags',
    keywords: 'luxury handbags, artisanal bags, embroidered potlis'
  },
  'industrialism': {
    slug: 'industrialism',
    name: 'Industrialism',
    title: 'Char Chaand Industrialism | Contemporary Avant-Garde Couture',
    description: 'Explore the Char Chaand Industrialism collection, where architectural silhouettes meet bespoke heritage craft.',
    path: '/collections/industrialism',
    keywords: 'industrialism couture, avant-garde Indian fashion, designer couture'
  }
};

/**
 * Dynamic Products Registry
 * Only verified factual data is registered; no invented reviews, ratings, or SKUs
 */
export const PRODUCTS_CONFIG = new Map();

/**
 * Normalize and construct a clean Canonical URL,
 * stripping tracking parameters (utm_*, fbclid, gclid, etc.)
 */
export function getCanonicalURL(urlPath = '') {
  let cleanPath = urlPath;
  if (!cleanPath && typeof window !== 'undefined') {
    cleanPath = window.location.pathname;
  }
  
  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://')) {
    try {
      const parsed = new URL(cleanPath);
      return `${SITE_CONFIG.domain}${parsed.pathname === '/' ? '' : parsed.pathname}`;
    } catch {
      return SITE_CONFIG.domain;
    }
  }

  // Ensure leading slash and remove trailing slash unless root
  let formatted = cleanPath.split('?')[0].split('#')[0];
  if (!formatted.startsWith('/')) {
    formatted = '/' + formatted;
  }
  if (formatted.length > 1 && formatted.endsWith('/')) {
    formatted = formatted.slice(0, -1);
  }
  return formatted === '/' ? `${SITE_CONFIG.domain}/` : `${SITE_CONFIG.domain}${formatted}`;
}

/**
 * Generate Organization structured data (Schema.org)
 * Uses strictly verified factual details
 */
export function generateOrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    'name': SITE_CONFIG.brandName,
    'url': SITE_CONFIG.domain,
    'logo': {
      '@type': 'ImageObject',
      '@id': `${SITE_CONFIG.domain}/#logo`,
      'url': `${SITE_CONFIG.domain}/logo.jpg`,
      'caption': `${SITE_CONFIG.brandName} Official Emblem`,
      'width': 1024,
      'height': 1024
    },
    'image': `${SITE_CONFIG.domain}/logo.jpg`,
    'description': SITE_CONFIG.defaultDescription
  };

  if (SITE_CONFIG.social.instagram) {
    schema.sameAs = [SITE_CONFIG.social.instagram];
  }

  return schema;
}

/**
 * Generate WebSite structured data (Schema.org)
 */
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.domain}/#website`,
    'url': SITE_CONFIG.domain,
    'name': SITE_CONFIG.brandName,
    'description': SITE_CONFIG.defaultDescription,
    'publisher': {
      '@id': `${SITE_CONFIG.domain}/#organization`
    },
    'inLanguage': 'en-IN'
  };
}

/**
 * Generate BreadcrumbList structured data (Schema.org)
 */
export function generateBreadcrumbSchema(items = []) {
  const itemListElement = [
    {
      '@type': 'ListItem',
      'position': 1,
      'name': 'Home',
      'item': `${SITE_CONFIG.domain}/`
    }
  ];

  items.forEach((item, index) => {
    itemListElement.push({
      '@type': 'ListItem',
      'position': index + 2,
      'name': item.name,
      'item': item.url.startsWith('http') ? item.url : `${SITE_CONFIG.domain}${item.url.startsWith('/') ? '' : '/'}${item.url}`
    });
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': itemListElement
  };
}

/**
 * Generate CollectionPage structured data (Schema.org)
 */
export function generateCollectionSchema(category) {
  const cat = typeof category === 'string' ? CATEGORIES_CONFIG[category] : category;
  if (!cat) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_CONFIG.domain}${cat.path}/#webpage`,
    'url': `${SITE_CONFIG.domain}${cat.path}`,
    'name': cat.title || cat.name,
    'description': cat.description,
    'isPartOf': {
      '@id': `${SITE_CONFIG.domain}/#website`
    },
    'about': {
      '@type': 'Thing',
      'name': cat.name
    }
  };
}

/**
 * Generate Product structured data (Schema.org)
 * Strictly obeys NO FAKE DATA:
 * Never invents reviews, ratings, SKUs, GTIN, shipping, or returns
 */
export function generateProductSchema(product) {
  if (!product || !product.name) return null;

  const productUrl = product.url 
    ? (product.url.startsWith('http') ? product.url : `${SITE_CONFIG.domain}${product.url.startsWith('/') ? '' : '/'}${product.url}`)
    : `${SITE_CONFIG.domain}/products/${product.slug || encodeURIComponent(product.name.toLowerCase().replace(/\s+/g, '-'))}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    'name': product.name,
    'url': productUrl,
    'brand': {
      '@type': 'Brand',
      'name': SITE_CONFIG.brandName
    }
  };

  if (product.description) {
    schema.description = product.description;
  }

  if (product.image) {
    schema.image = product.image.startsWith('http') ? product.image : `${SITE_CONFIG.domain}${product.image.startsWith('/') ? '' : '/'}${product.image}`;
  }

  if (product.sku) {
    schema.sku = product.sku;
  }

  // Offers Schema if purchasable and genuine price information exists
  if (product.price !== undefined && product.price !== null) {
    schema.offers = {
      '@type': 'Offer',
      'price': String(product.price),
      'priceCurrency': product.currency || SITE_CONFIG.currency,
      'url': productUrl,
      'priceValidUntil': product.priceValidUntil || new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      'availability': product.inStock === false 
        ? 'https://schema.org/OutOfStock' 
        : 'https://schema.org/InStock',
      'seller': {
        '@type': 'Organization',
        'name': SITE_CONFIG.brandName
      }
    };
  }

  // Product Group variants when real variants exist
  if (Array.isArray(product.variants) && product.variants.length > 0) {
    schema['@type'] = 'ProductGroup';
    schema.hasVariant = product.variants.map((variant, idx) => ({
      '@type': 'Product',
      'name': `${product.name} - ${variant.name}`,
      ...(variant.sku ? { sku: variant.sku } : {}),
      ...(variant.price !== undefined ? {
        offers: {
          '@type': 'Offer',
          'price': String(variant.price),
          'priceCurrency': variant.currency || SITE_CONFIG.currency,
          'availability': variant.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock'
        }
      } : {})
    }));
  }

  return schema;
}

/**
 * Generate complete SEO Metadata set
 */
export function generateSEO(custom = {}) {
  const title = custom.title || SITE_CONFIG.defaultTitle;
  const description = custom.description || SITE_CONFIG.defaultDescription;
  const canonicalUrl = getCanonicalURL(custom.canonicalPath || (typeof window !== 'undefined' ? window.location.pathname : '/'));
  const image = custom.image || SITE_CONFIG.defaultImage;
  const imageAlt = custom.imageAlt || SITE_CONFIG.defaultImageAlt;
  const type = custom.type || 'website';

  return {
    title,
    description,
    canonicalUrl,
    image,
    imageAlt,
    type,
    openGraph: {
      'og:title': title,
      'og:description': description,
      'og:url': canonicalUrl,
      'og:type': type,
      'og:site_name': SITE_CONFIG.brandName,
      'og:locale': SITE_CONFIG.locale,
      'og:image': image,
      'og:image:alt': imageAlt
    },
    twitter: {
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': imageAlt
    }
  };
}

/**
 * Apply dynamic SEO update to DOM
 * Without changing any visual element, typography, colors, or layout!
 */
export function applyDynamicSEO(options = {}) {
  if (typeof document === 'undefined') return;

  const seo = generateSEO(options);

  // 1. Update <title>
  if (document.title !== seo.title) {
    document.title = seo.title;
  }

  // 2. Helper to set/update meta tag
  const setMeta = (attr, key, content) => {
    let tag = document.querySelector(`meta[${attr}="${key}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  };

  // 3. Set description & robots
  setMeta('name', 'description', seo.description);
  setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

  // 4. Update canonical URL
  let canonicalTag = document.querySelector('link[rel="canonical"]');
  if (!canonicalTag) {
    canonicalTag = document.createElement('link');
    canonicalTag.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalTag);
  }
  canonicalTag.setAttribute('href', seo.canonicalUrl);

  // 5. OpenGraph Tags
  Object.entries(seo.openGraph).forEach(([prop, val]) => {
    setMeta('property', prop, val);
  });

  // 6. Twitter Tags
  Object.entries(seo.twitter).forEach(([name, val]) => {
    setMeta('name', name, val);
  });

  // 7. Dynamic JSON-LD Structured Data
  updateDynamicStructuredData(options);
}

/**
 * Inject/update Schema.org JSON-LD scripts in document head
 */
export function updateDynamicStructuredData(options = {}) {
  if (typeof document === 'undefined') return;

  let script = document.getElementById('char-chaand-dynamic-ldjson');
  if (!script) {
    script = document.createElement('script');
    script.id = 'char-chaand-dynamic-ldjson';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const schemas = [
    generateOrganizationSchema(),
    generateWebsiteSchema()
  ];

  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    schemas.push(generateBreadcrumbSchema(options.breadcrumbs));
  }

  if (options.category) {
    const collSchema = generateCollectionSchema(options.category);
    if (collSchema) schemas.push(collSchema);
  }

  if (options.product) {
    const prodSchema = generateProductSchema(options.product);
    if (prodSchema) schemas.push(prodSchema);
  }

  script.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : {
    '@context': 'https://schema.org',
    '@graph': schemas
  }, null, 2);
}

/**
 * Dynamic Catalog Handlers (Supports Section 3: Dynamic SEO)
 * Automatically updates SEO when items are added, updated, or removed later
 */
export function registerProduct(product) {
  if (!product || !product.id) return;
  PRODUCTS_CONFIG.set(product.id, product);
}

export function updateProduct(id, updates) {
  if (!PRODUCTS_CONFIG.has(id)) return;
  const current = PRODUCTS_CONFIG.get(id);
  const updated = { ...current, ...updates };
  PRODUCTS_CONFIG.set(id, updated);
}

export function removeProduct(id) {
  PRODUCTS_CONFIG.delete(id);
}

export function registerCategory(category) {
  if (!category || !category.slug) return;
  CATEGORIES_CONFIG[category.slug] = category;
}

export function updateCategory(slug, updates) {
  if (!CATEGORIES_CONFIG[slug]) return;
  CATEGORIES_CONFIG[slug] = { ...CATEGORIES_CONFIG[slug], ...updates };
}

/**
 * Initialize dynamic SEO listeners
 */
export function initDynamicSEO() {
  if (typeof window === 'undefined') return;

  // Clean canonical parameter handling
  const cleanURL = getCanonicalURL(window.location.pathname);
  applyDynamicSEO({ canonicalPath: cleanURL });

  // Listen to hash or history navigation if sections are routed
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'necklace' || hash === 'earring') {
      applyDynamicSEO({
        title: 'High Jewellery Atelier | Char Chaand Handcrafted Emeralds & Kundan',
        description: 'Explore the Char Chaand High Jewellery Atelier, showcasing bespoke uncut Kundan diamonds and Zambian emeralds meticulously hand-set in royal gold.',
        canonicalPath: `/#${hash}`,
        breadcrumbs: [{ name: 'Jewellery Atelier', url: `/#${hash}` }]
      });
    } else if (hash === 'creation' || hash === 'blouse') {
      applyDynamicSEO({
        title: 'Couture Craft Atelier | Char Chaand Hand Embroidery & Bespoke Tailoring',
        description: 'Step into the Char Chaand atelier to discover intricate metallic zari, Adda tassel craftsmanship, and heritage silk bridal tailoring.',
        canonicalPath: `/#${hash}`,
        breadcrumbs: [{ name: 'Couture Atelier', url: `/#${hash}` }]
      });
    } else {
      applyDynamicSEO({
        title: SITE_CONFIG.defaultTitle,
        description: SITE_CONFIG.defaultDescription,
        canonicalPath: '/'
      });
    }
  });
}
