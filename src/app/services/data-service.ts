import { HttpClient } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { forkJoin, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private http: HttpClient) { }

  getCategories() {
    return this.http.get<any>('assets/categories.json');
  }

  getSubCategories() {
    return this.http.get<any>('assets/subCategories.json');
  }

  getProducts() {
    return this.http.get<any>('assets/products.json');
  }


  // isSubCategory(slug: string) {
  //   return forkJoin({
  //     subCategories: this.getSubCategories(),
  //     products: this.getProducts()
  //   }).pipe(
  //     map(({ subCategories, products }) => {
  //       console.log('SubCategories:', subCategories);
  //       const sub = subCategories.find((s: any) => s.url === slug);
  //       if (sub) return { type: 'subCategory', data: sub };

  //       const product = products.find((p: any) => p.url === slug);
  //       if (product) return { type: 'product', data: product };

  //       return null;
  //     })
  //   );
  // }

  isSubCategory(slug: string) {
    return this.getSubCategories().pipe(
      map((subCategories: any[]) => {
        const sub = subCategories.find((s: any) => s.id === slug);
        return sub ? { type: 'subCategory', data: sub } : null;
      })
    );
  }

  isProduct(slug: string) {
    return this.getProducts().pipe(
      map((products: any[]) => {
        const product = products.find((p: any) => p.url === slug);
        return product ? { type: 'product', data: product } : null;
      })
    );
  }

  createInjector(slug: string): Injector {
    return Injector.create({
      providers: [
        { provide: 'slug', useValue: slug }
      ]
    });
  }
}
