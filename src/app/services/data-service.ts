import { HttpClient } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { forkJoin, map, switchMap } from 'rxjs';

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

  getSubCategoryProducts(sub_category_id: string) {
    return this.http.get<any>('assets/products.json').pipe(
      map((products: any[]) => {
        return products.filter(product => product.sub_category_id == sub_category_id);
      }));
  }

  getBreadCumbs(id: string) {
    return this.http.get<any>('assets/subCategories.json').pipe(
      switchMap((subcategories: any[]) => {
        const subCategory = subcategories.find(subcategory => subcategory.id == id);
        return this.getCategories().pipe(
          map(categories => {
            const category = categories.find((category: any) => category.id == subCategory.category_id);
            return [
              { id: '/home', name: 'Home' },
              { id: `/${category.type_id}`, name: category.type },
              { id: `/${category.type_id}`, name: category.name },
              { id: null, name: subCategory.name },
            ];
          })
        )
      })
    );
  }

  getCategoryDetails(subCategoryFilePath: string) {
    return this.http.get<any>(`${'assets/subcategories/' + subCategoryFilePath + '.json'}`);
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
        const product = products.find((p: any) => p.id === slug);
        return product ? { type: 'product', data: product } : null;
      })
    );
  }

  createInjector(subCategory: string, productId?: string): Injector {
    return Injector.create({
      providers: [
        { provide: 'subCategory', useValue: subCategory },
        { provide: 'productId', useValue: productId }
      ]
    });
  }
}
