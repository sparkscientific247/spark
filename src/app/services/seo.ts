import { Injectable, Inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';


@Injectable({
  providedIn: 'root'
})
export class Seo {

  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {}

  // Update title, description, keywords, and canonical URL
  updateSeo(
    title: string,
    description: string,
    keywords: string,
    canonicalUrl?: string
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
}
