import {
  Component,
  ElementRef,
  ViewChild,
  ViewChildren,
  QueryList,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-general-laboratory-instruments',
  standalone: false,
  templateUrl: './general-laboratory-instruments.html',
  styleUrl: './general-laboratory-instruments.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GeneralLaboratoryInstruments {

  activeCategory = 'all-categories';
  searchTerm: string = '';
  highlightedSubcategory: string = '';
  activeCategoryName: string = 'General Laboratory Instruments';
  categories: any[] = [];

  @ViewChild('ourShopSection') ourShopSection!: ElementRef;
  @ViewChildren('categoryCard') categoryCards!: QueryList<ElementRef>;
  stateParam: any;

  constructor(
    private router: Router,
    private dataService: DataService,
    private cdr: ChangeDetectorRef
  ) {
    const navigation = this.router.getCurrentNavigation();
    // if (performance && performance.getEntriesByType) {
    //   const perfEntries = performance.getEntriesByType("navigation");
    //   console.log("Performance API - navigation entries: ", perfEntries);
    //   if (perfEntries && perfEntries.length > 0 && (perfEntries[0] as PerformanceNavigationTiming).type === 'reload') {
    //     console.log("Page reloaded");
    //     history.state && history.replaceState({}, '');
    //   }
    // }
    if (navigation && navigation.extras.state) {
      this.stateParam = navigation.extras.state;
    }
  }

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
    this.dataService.updatemeta(
      'General Laboratory Instruments - Spark Scientific',
      'Explore our wide range of General Laboratory Instruments including Microscopes, Centrifuges, Spectrophotometers, and more. Quality equipment for all your lab needs.',
      'Laboratory Instruments, Microscopes, Centrifuges, Spectrophotometers, Lab Equipment'
    );
    this.getCategories();
  }

  ngAfterViewInit(): void {
    if (this.stateParam && this.stateParam['category']) {
      this.setActiveCategory(this.stateParam['category'].id);
    } else {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' }); //  Scrolls to top
        Aos.refresh();
      }, 100); // slight delay to allow DOM to render
    }
  }

  getCategories() {
    this.dataService.getCategories().subscribe((categories) => {
      if (categories.length > 0) {
        this.categories = categories.filter((cat:any) => cat.type_id === 'general-lab-instruments');
        this.cdr.detectChanges(); // Ensure view updates with new categories
      }
    });
  }

  setActiveCategory(id: string) {
    this.activeCategory = id;
    this.highlightedSubcategory = ''; // Clear any previously highlighted subcategory
    this.getActiveCategoryDisplay();

    setTimeout(() => {
      if (id === 'all-categories') {
        this.ourShopSection?.nativeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      } else {
        const index = this.categories.findIndex((v) => v.id === id);
        // console.log('Scrolling to category index:', index, this.categoryCards);
        if (index !== -1 && this.categoryCards) {
          const cardElement = this.categoryCards.get(index);
          cardElement?.nativeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    }, 100);
  }

  getActiveCategoryDisplay(): void {
    if (this.activeCategory === 'all-categories') {
      this.activeCategoryName = 'General Laboratory Instruments';
    }

    const selected = this.categories.find((v) => v.id === this.activeCategory);
    this.activeCategoryName = selected ? selected.name : 'General Laboratory Instruments';
  }



  // searchCategory() {
  //   const term = this.searchTerm.toLowerCase().trim();

  //   if (!term) {
  //     // Reset to default when search bar is cleared
  //     this.activeCategory = 'all-categories';
  //     this.highlightedSubcategory = '';

  //     setTimeout(() => {
  //       this.ourShopSection?.nativeElement.scrollIntoView({
  //         behavior: 'smooth',
  //         block: 'start',
  //       });
  //     }, 100);

  //     return;
  //   }

  //   // First: search subcategories
  //   for (let i = 0; i < this.verticals.length; i++) {
  //     const vertical = this.verticals[i];
  //     const matchedSub = vertical.subcategories.find(
  //       (sub) =>
  //         sub.toLowerCase().startsWith(term) || sub.toLowerCase().includes(term)
  //     );

  //     if (matchedSub) {
  //       this.activeCategory = vertical.name;
  //       this.highlightedSubcategory = matchedSub;

  //       setTimeout(() => {
  //         const cardElement = this.categoryCards.get(i);
  //         cardElement?.nativeElement.scrollIntoView({
  //           behavior: 'smooth',
  //           block: 'start',
  //         });
  //       }, 100);
  //       return;
  //     }
  //   }

  //   // Second: search categories
  //   const categoryIndex = this.verticals.findIndex(
  //     (v) =>
  //       v.name.toLowerCase().includes(term) ||
  //       v.display.toLowerCase().includes(term)
  //   );

  //   if (categoryIndex !== -1) {
  //     const matched = this.verticals[categoryIndex];
  //     this.activeCategory = matched.name;
  //     this.highlightedSubcategory = '';

  //     setTimeout(() => {
  //       const cardElement = this.categoryCards.get(categoryIndex);
  //       cardElement?.nativeElement.scrollIntoView({
  //         behavior: 'smooth',
  //         block: 'start',
  //       });
  //     }, 100);
  //     return;
  //   }

  //   alert('No matching category or subcategory found.');
  // }

  // onSearchInputChange() {
  //   const term = this.searchTerm.toLowerCase().trim();
  //   if (!term) {
  //     this.activeCategory = 'all-categories';
  //     this.highlightedSubcategory = '';

  //     setTimeout(() => {
  //       this.ourShopSection?.nativeElement.scrollIntoView({
  //         behavior: 'smooth',
  //         block: 'start',
  //       });
  //     }, 100);
  //   }
  // }
}
