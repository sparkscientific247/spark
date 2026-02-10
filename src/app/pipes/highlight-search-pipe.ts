import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'highlightSearch',
  standalone: false
})
export class HighlightSearchPipe implements PipeTransform {

  constructor(private sanitizer: DomSanitizer) { }

  transform(text: string, searchTerm: string): SafeHtml {
    if (!text || !searchTerm) {
      return text;
    }

    text = text.length > 400 ? text.substring(0, 400) + '...' : text;
    // const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Split by commas, trim spaces, and escape regex characters
    const terms = searchTerm
      .split(/[\s,]+/)  // Split by spaces or commas
      // .split(',')  // Split by spaces or commas
      .map(term => term.trim())
      .filter(term => term.length > 1)
      .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); // escape regex

    if (terms.length === 0) return text;
    const regex = new RegExp(terms.join('|'), 'gi');
    const highlightedText = text.replace(regex, (match) => `<span class="highlight">${match}</span>`);
    return this.sanitizer.bypassSecurityTrustHtml(highlightedText);
  }

}
