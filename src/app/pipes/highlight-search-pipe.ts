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

    const regex = new RegExp(searchTerm, 'gi');
    const highlightedText = text.replace(regex, (match) => `<span class="highlight">${match}</span>`);
    return this.sanitizer.bypassSecurityTrustHtml(highlightedText);
  }

}
