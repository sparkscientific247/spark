import { Injectable, Inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Seo {
  constructor(
    private titleService: Title,
    private title: Title,
    private meta: Meta,
    private metaService: Meta,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  // Update title, description, keywords, and canonical URL
  updateSeo(
    title: string,
    description: string,
    keywords: string,
    canonicalUrl?: string,
  ) {
    // Set page title
    this.titleService.setTitle(title);

    // Set meta description
    this.metaService.updateTag({ name: 'description', content: description });

    // Set meta keywords
    this.metaService.updateTag({ name: 'keywords', content: keywords });

    // Set canonical URL
    const link: HTMLLinkElement =
      this.document.querySelector("link[rel='canonical']") ||
      this.document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', canonicalUrl || this.document.URL);

    if (!link.parentElement) {
      this.document.head.appendChild(link);
    }
  }
  // ✅ ADD THIS: Canonical ONLY – for /careers inner pages
  setCareersCanonicalOnly(canonicalUrl: string) {
    const link: HTMLLinkElement =
      this.document.querySelector("link[rel='canonical']") ||
      this.document.createElement('link');

    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', canonicalUrl);

    if (!link.parentElement) {
      this.document.head.appendChild(link);
    }
  }

  // inside Seo service
  public setCareersOgTags(
    canonicalUrl: string,
    ogTitle: string,
    ogDescription: string,
    ogImage: string,
  ) {
    const doc = this.document;

    // 1. Page Title update
    this.titleService.setTitle(ogTitle);

    // 2. Canonical URL update
    let link: HTMLLinkElement =
      doc.querySelector("link[rel='canonical']") || doc.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', canonicalUrl);
    if (!link.parentElement) doc.head.appendChild(link);

    // 3. Open Graph Tags (Facebook uses 'property' attribute)
    const ogTags = [
      { property: 'og:title', content: ogTitle },
      { property: 'og:description', content: ogDescription },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:image', content: ogImage },
      { property: 'og:image:secure_url', content: ogImage },
      { property: 'og:type', content: 'website' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
    ];

    ogTags.forEach((tag) => {
      // Check if tag already exists, then update it, else create it
      let element = doc.querySelector(
        `meta[property='${tag.property}']`,
      ) as HTMLMetaElement;
      if (!element) {
        element = doc.createElement('meta');
        element.setAttribute('property', tag.property);
        doc.head.appendChild(element);
      }
      element.setAttribute('content', tag.content);
    });

    // 4. Standard Meta Description for Search Engines
    this.metaService.updateTag({ name: 'description', content: ogDescription });
  }
  setOgTags(url: string, title: string, image: string) {
    this.title.setTitle(title);

    // og:title
    this.meta.updateTag({
      property: 'og:title',
      content: title,
    });

    // og:image
    this.meta.updateTag({
      property: 'og:image',
      content: image,
    });

    // og:url
    this.meta.updateTag({
      property: 'og:url',
      content: url,
    });
  }
}
