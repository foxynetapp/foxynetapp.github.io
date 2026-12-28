import { clients, github, spec } from './project.mjs';

export function metadata({ origin, lang, url, title, description, faq, platforms, needsConfig }) {
  const ref = (id) => ({ '@id': id });
  const publisher = ref(origin + '/#organization');
  const site = ref(origin + '/#website');
  const applications = clients.map(({ repo }) => ref(origin + '/#foxy-' + repo));
  const questions = ref(url + '#faq');
  const page = ref(url + '#page');
  const core = ref(github + '/core');
  const usub = ref(spec);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...publisher,
        '@type': 'Organization',
        name: 'Foxynet VPN Client',
        alternateName: 'foxynetapp',
        url: github,
        logo: origin + '/assets/foxy.svg',
      },
      {
        ...site,
        '@type': 'WebSite',
        name: 'Foxy',
        alternateName: 'فاکسی',
        url: origin + '/',
        inLanguage: ['fa', 'en'],
        publisher,
      },
      {
        ...page,
        '@type': 'WebPage',
        url,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: site,
        publisher,
        mainEntity: applications,
        mentions: [core, usub],
        hasPart: questions,
        primaryImageOfPage: { '@type': 'ImageObject', contentUrl: origin + '/assets/foxy.png' },
        relatedLink: [url + 'index.md', origin + '/foxy.json'],
      },
      ...clients.flatMap(({ repo, name, tag, source, release, files, date }, i) => [
        {
          ...applications[i],
          '@type': 'SoftwareApplication',
          name,
          publisher,
          operatingSystem: repo === 'desktop' ? ['Windows x64', 'Linux x86_64'] : 'Android 8.0+',
          applicationCategory: 'UtilitiesApplication',
          softwareVersion: tag.slice(1),
          dateModified: date,
          releaseNotes: release,
          url: source,
          inLanguage: ['fa', 'en'],
          isAccessibleForFree: true,
          screenshot: origin + '/assets/' + repo + '-hero.webp',
          description: { '@value': needsConfig, '@language': lang },
          ...(repo === 'desktop'
            ? { softwareRequirements: 'Linux x86_64 (glibc 2.39+) or Windows x64' }
            : {}),
          downloadUrl: platforms
            .filter((p) => p.client.repo === repo)
            .flatMap((p) => p.variants.map(([key]) => files[key].url)),
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: release },
          license: source + '/blob/main/LICENSE',
          subjectOf: [page, ref(source + '#source')],
        },
        {
          '@id': source + '#source',
          '@type': 'SoftwareSourceCode',
          name,
          codeRepository: source,
          publisher,
          targetProduct: applications[i],
          isBasedOn: core,
        },
      ]),
      {
        ...core,
        '@type': 'SoftwareSourceCode',
        name: 'foxy-core',
        codeRepository: core['@id'],
        programmingLanguage: 'Rust',
        publisher,
        targetProduct: applications,
      },
      {
        ...usub,
        '@type': 'TechArticle',
        name: 'Universal Subscription (USUB) v1',
        version: '1',
        creativeWorkStatus: 'Draft',
        url: spec,
        inLanguage: 'en',
        publisher,
      },
      {
        ...questions,
        '@type': 'FAQPage',
        inLanguage: lang,
        isPartOf: page,
        about: applications,
        mainEntity: faq.map(([id, name, text]) => ({
          '@type': 'Question',
          '@id': url + '#faq-' + id,
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  };
}
