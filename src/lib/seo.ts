/** Sitewide SEO / JSON-LD helpers for Canadian Data Insights */

export const SITE_URL = 'https://canadiandatainsights.com';
export const SITE_NAME = 'Canadian Data Insights';
export const CONTACT_EMAIL = 'contact@canadiandatainsights.com';
export const OGL_LICENSE_URL =
  'https://open.canada.ca/en/open-government-licence-canada';
export const STATCAN_OPEN_LICENCE_URL =
  'https://www.statcan.gc.ca/en/terms-conditions/open-licence';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;
export const YOUTUBE_URL =
  'https://www.youtube.com/channel/UCkKDB5U853YVBnfAPIlPHTw';

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  email: CONTACT_EMAIL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/logo-512.png`,
    width: 512,
    height: 512,
  },
  sameAs: [YOUTUBE_URL],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description:
    'Interactive Canadian insights from Statistics Canada — census profiles, housing, consumer prices, and inflation.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-CA',
};

/** Sitewide Organization + WebSite (no SearchAction — site has no search URL). */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}

export function locationJsonLd(opts: {
  name: string;
  slug: string;
  geoLevel: string;
  province?: string;
  provinceSlug?: string;
  population?: number | null;
  medianIncome?: number | null;
  description: string;
  /** Document title without the site suffix. Kept in sync with the meta title. */
  pageTitle?: string;
  /** Optional editorial snapshot — uses real schema.org types only. */
  snapshot?: {
    about: string;
    seeAndDo?: { name: string; why: string }[];
  } | null;
}): Record<string, unknown>[] {
  const pageUrl = `${SITE_URL}/location/${opts.slug}/`;
  const placeType =
    opts.geoLevel === 'Province' || opts.geoLevel === 'Territory'
      ? 'AdministrativeArea'
      : opts.geoLevel === 'Country'
        ? 'Country'
        : 'City';

  const additionalProperty: Record<string, unknown>[] = [];
  if (opts.population != null && Number.isFinite(opts.population)) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Population (2021)',
      value: opts.population,
    });
  }
  if (opts.medianIncome != null && Number.isFinite(opts.medianIncome) && opts.medianIncome > 0) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Median household income after tax (2021)',
      value: opts.medianIncome,
      unitText: 'CAD',
    });
  }

  const place: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': placeType,
    name: opts.name,
    url: pageUrl,
    description: opts.snapshot?.about?.trim() || opts.description,
    containedInPlace:
      opts.province && opts.geoLevel !== 'Province' && opts.geoLevel !== 'Territory'
        ? { '@type': 'AdministrativeArea', name: opts.province }
        : { '@type': 'Country', name: 'Canada' },
  };
  if (additionalProperty.length) {
    place.additionalProperty = additionalProperty;
  }

  const attractions = (opts.snapshot?.seeAndDo ?? []).filter(
    (placeItem) => placeItem.name?.trim() && placeItem.why?.trim()
  );
  if (attractions.length) {
    place.containsPlace = attractions.map((attraction) => ({
      '@type': 'TouristAttraction',
      name: attraction.name,
      description: attraction.why,
    }));
  }

  const dataset: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: opts.pageTitle || `${opts.name} — population & demographics profile`,
    description: opts.description,
    url: pageUrl,
    license: OGL_LICENSE_URL,
    creator: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    isBasedOn: {
      '@type': 'WebPage',
      name: 'Sources & methodology',
      url: `${SITE_URL}/sources/`,
    },
    temporalCoverage: '2021',
    spatialCoverage: {
      '@type': placeType,
      name: opts.name,
    },
    variableMeasured: additionalProperty.length
      ? additionalProperty.map((p) => (p as { name: string }).name)
      : ['Population', 'Household income', 'Demographics'],
  };

  const crumbItems: { name: string; path: string }[] = [{ name: 'Home', path: '/' }];
  if (
    opts.province &&
    opts.provinceSlug &&
    opts.geoLevel !== 'Province' &&
    opts.geoLevel !== 'Territory' &&
    opts.geoLevel !== 'Country'
  ) {
    crumbItems.push({ name: opts.province, path: `/location/${opts.provinceSlug}/` });
  }
  crumbItems.push({ name: opts.name, path: `/location/${opts.slug}/` });
  const crumbs = breadcrumbJsonLd(crumbItems);

  return [place, dataset, crumbs];
}

export function blogPostingJsonLd(opts: {
  title: string;
  slug: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  category?: string;
  image?: string;
  authorName?: string;
}): Record<string, unknown>[] {
  const pageUrl = `${SITE_URL}/blog/${opts.slug}/`;
  const imageUrl = opts.image
    ? opts.image.startsWith('http')
      ? opts.image
      : `${SITE_URL}${opts.image}`
    : DEFAULT_OG_IMAGE;

  let isoDate = opts.datePublished;
  const parsed = Date.parse(opts.datePublished);
  if (!Number.isNaN(parsed)) {
    isoDate = new Date(parsed).toISOString().slice(0, 10);
  }

  let isoMod = isoDate;
  if (opts.dateModified) {
    const parsedMod = Date.parse(opts.dateModified);
    isoMod = Number.isNaN(parsedMod) ? opts.dateModified : new Date(parsedMod).toISOString().slice(0, 10);
  }

  const isNews =
    (opts.category || '').toLowerCase().includes('news') ||
    opts.slug.includes('news-roundup');

  const authorObj = opts.authorName
    ? {
        '@type': 'Person',
        '@id': `${SITE_URL}/author/andrew/#person`,
        name: opts.authorName,
        url: `${SITE_URL}/author/andrew/`,
      }
    : {
        '@type': 'Person',
        '@id': `${SITE_URL}/author/andrew/#person`,
        name: 'Andrew',
        url: `${SITE_URL}/author/andrew/`,
      };

  const article = {
    '@context': 'https://schema.org',
    '@type': isNews ? 'NewsArticle' : 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    image: [imageUrl],
    datePublished: isoDate,
    dateModified: isoMod,
    author: authorObj,
    publisher: organization,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    url: pageUrl,
    inLanguage: 'en-CA',
  };

  const crumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: opts.title, path: `/blog/${opts.slug}/` },
  ]);

  return [article, crumbs];
}

export function costOfLivingJsonLd(opts: {
  description: string;
  referenceMonth: string;
}): Record<string, unknown>[] {
  const pageUrl = `${SITE_URL}/cost-of-living/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Cost of living in Canada',
      url: pageUrl,
      description: opts.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en-CA',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'Consumer Price Index and selected retail prices',
      description: opts.description,
      url: pageUrl,
      license: OGL_LICENSE_URL,
      creator: {
        '@type': 'Organization',
        name: 'Statistics Canada',
        url: 'https://www.statcan.gc.ca/',
      },
      publisher: organization,
      temporalCoverage: opts.referenceMonth,
      spatialCoverage: { '@type': 'Country', name: 'Canada' },
      isBasedOn: [
        {
          '@type': 'CreativeWork',
          name: 'Consumer Price Index, monthly, not seasonally adjusted',
          url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401',
        },
        {
          '@type': 'CreativeWork',
          name: 'Monthly average retail prices for selected products',
          url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810024501',
        },
      ],
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Cost of living', path: '/cost-of-living/' },
    ]),
  ];
}

export function releaseDatasetJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  csvPath: string;
  temporalCoverage: string;
  tables: { name: string; url: string }[];
}): Record<string, unknown>[] {
  const pageUrl = new URL(opts.path, SITE_URL).toString();
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: opts.name,
      description: opts.description,
      url: pageUrl,
      creator: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      license: STATCAN_OPEN_LICENCE_URL,
      temporalCoverage: opts.temporalCoverage,
      spatialCoverage: { '@type': 'Country', name: 'Canada' },
      distribution: {
        '@type': 'DataDownload',
        encodingFormat: 'text/csv',
        contentUrl: new URL(opts.csvPath, SITE_URL).toString(),
      },
      isBasedOn: opts.tables.map((table) => ({
        '@type': 'CreativeWork',
        name: table.name,
        url: table.url,
        creator: { '@type': 'Organization', name: 'Statistics Canada' },
      })),
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Data', path: '/data/' },
      { name: opts.name, path: opts.path },
    ]),
  ];
}

export function inflationPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  csvPath?: string;
  temporalCoverage: string;
  tables: { name: string; url: string }[];
}): Record<string, unknown>[] {
  const pageUrl = new URL(opts.path, SITE_URL).toString();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Inflation', path: '/inflation/' },
  ];
  if (opts.path !== '/inflation/') {
    crumbs.push({ name: opts.name, path: opts.path });
  }
  const dataset: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: opts.name,
    description: opts.description,
    url: pageUrl,
    creator: { '@id': `${SITE_URL}/#organization` },
    license: STATCAN_OPEN_LICENCE_URL,
    temporalCoverage: opts.temporalCoverage,
    spatialCoverage: { '@type': 'Country', name: 'Canada' },
    isBasedOn: opts.tables.map((table) => ({
      '@type': 'CreativeWork',
      name: table.name,
      url: table.url,
      creator: { '@type': 'Organization', name: 'Statistics Canada' },
    })),
  };
  if (opts.csvPath) {
    dataset.distribution = {
      '@type': 'DataDownload',
      encodingFormat: 'text/csv',
      contentUrl: new URL(opts.csvPath, SITE_URL).toString(),
    };
  }
  return [
    dataset,
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: opts.name,
      url: pageUrl,
      description: opts.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en-CA',
    },
    breadcrumbJsonLd(crumbs),
  ];
}

export function dataHubJsonLd(description: string): Record<string, unknown>[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Release-day data',
      url: `${SITE_URL}/data/`,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en-CA',
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Data', path: '/data/' },
    ]),
  ];
}

export function sourcesJsonLd(): Record<string, unknown>[] {
  const pageUrl = `${SITE_URL}/sources/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Data sources and methodology',
      url: pageUrl,
      description:
        'How Canadian Data Insights sources Statistics Canada census profiles, housing tables, the Consumer Price Index, and retail prices under the Open Government Licence - Canada.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: {
        '@type': 'Dataset',
        name: 'Statistics Canada Census of Population, 2021',
        license: OGL_LICENSE_URL,
        creator: {
          '@type': 'Organization',
          name: 'Statistics Canada',
          url: 'https://www.statcan.gc.ca/',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'Canadian Data Insights — processed Census 2021 location profiles',
      description:
        'Location-level profiles derived from Statistics Canada Census of Population 2021, presented under the Open Government Licence - Canada.',
      url: pageUrl,
      license: OGL_LICENSE_URL,
      creator: {
        '@type': 'Organization',
        name: 'Statistics Canada',
        url: 'https://www.statcan.gc.ca/',
      },
      publisher: organization,
      isBasedOn: {
        '@type': 'CreativeWork',
        name: 'Census of Population, 2021',
        creator: { '@type': 'Organization', name: 'Statistics Canada' },
      },
      temporalCoverage: '2021',
      spatialCoverage: { '@type': 'Country', name: 'Canada' },
    },
  ];
}
