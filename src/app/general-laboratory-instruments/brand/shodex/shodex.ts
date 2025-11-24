import { Component, ElementRef, ViewChild } from '@angular/core';


@Component({
  selector: 'app-shodex',
  standalone: false,
  templateUrl: './shodex.html',
  styleUrl: './shodex.scss'
})
export class Shodex {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;

 scrollTo(sectionId: string) {
  const element = document.getElementById(sectionId);

  if (element) {
    const rect = element.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 90; // 👈 50px top space

    window.scrollTo({
      top: offset,
      behavior: 'smooth'
    });
  }
}
}
