import { HttpClient } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { forkJoin, map, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(
    private http: HttpClient,
    private metaService: Meta,
    private titleService: Title
  ) { }

  getCategories() {
    return this.http.get<any>('assets/categories.json');
  }

  getSubCategories() {
    return this.http.get<any>('assets/subCategories.json');
  }

  getProducts() {
    return this.http.get<any>('assets/products.json');
  }

  getAllProducts() {
    return this.http.get<any>('assets/pages.json');
  }
  // lifescience brnds
  getLifeSciences() {
    return this.http.get<any>('assets/life-sciences/brands.json');
  }

  // lifescience page inner page brnds
  getLifeScience() {
    return this.http.get<any>('assets/life-sciences/life-sciences.json');
  }
  getCompanyDetails(companyFileName: string) {
    return this.http.get<any>(
      `assets/columns-consumables/${companyFileName}.json`
    );
  }

  getSubCategoryProducts(sub_category_id: string) {
    return this.http.get<any>('assets/products.json').pipe(
      map((products: any[]) => {
        return products.filter(
          (product) => product.sub_category_id == sub_category_id
        );
      })
    );
  }

  getBreadCumbs(id: string) {
    return this.getSubCategories().pipe(
      switchMap((subcategories: any[]) => {
        const subCategory = subcategories.find(
          (subcategory) => subcategory.id == id
        );
        return this.getCategories().pipe(
          map((categories) => {
            const category = categories.find(
              (category: any) => category.id == subCategory.category_id
            );
            if (id == 'instruments' && category.type_id === 'life-sciences') {
              return [
                { id: '/home', name: 'Home' },
                { id: `/${category.type_id}`, name: category.type },
                // { id: `/${category.type_id}`, name: category.name },
                { id: null, name: subCategory.name },
              ];
            }
            return [
              { id: '/home', name: 'Home' },
              { id: `/${category.type_id}`, name: category.type },
              { id: `/${category.type_id}`, name: category.name },
              { id: null, name: subCategory.name },

            ];
          })
        );
      })
    );
  }

  getProductBreadCumbs(id: string) {
    return this.getProducts().pipe(
      switchMap((products: any[]) => {
        const product = products.find((product) => product.id == id);
        return this.getSubCategories().pipe(
          map((sub_categories) => {
            const subCategory = sub_categories.find(
              (category: any) => category.id == product.sub_category_id
            );
            return [
              { id: subCategory.category_id == 'instruments' ? `/${subCategory.category_id}` :`/${subCategory.id}`, name: subCategory.name , subcategoryID: subCategory.id, productId: product.id},
              { id: null, name: product.name },
            ];
          })
        );
      })
    );
  }

  getProductRelatedCategories(sub_category_id: string) {
    return this.getSubCategories().pipe(
      switchMap((subcategories: any[]) => {
        const subCategory = subcategories.find(
          (subcategory) => subcategory.id == sub_category_id
        );
        return this.getCategories().pipe(
          map((categories) => {
            return categories.filter(
              (category: any) => category.id !== subCategory.category_id
            );
          })
        );
      })
    );
  }

  getSubCategoryDetails(subCategoryFilePath: string) {
    return this.http.get<any>(
      `${'assets/subcategories/' + subCategoryFilePath + '.json'}`
    );
  }

  getProductDetails(productFileName: string) {
    return this.http.get<any>(
      `${'assets/products/' + productFileName + '.json'}`
    );
  }



  //  getLifeScienceProductDetails(productFileName: string) {
  //     return this.http.get<any>(
  //       `${'assets/life-sciences/product/' + productFileName + '.json'}`
  //     );
  //   }
  //   isLifeSciencesProduct(productSlug: string) {
  //   return this.getLifeScienceProductDetails(productSlug).pipe(
  //     map(productData => !!productData),  // return true if product data found
  //              // return false if an error occurs (e.g., 404)
  //   );
  // }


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
        { provide: 'productId', useValue: productId },
      ],
    });
  }
  createLifeSciencesInjector(productSlug: string): Injector {
    return Injector.create({
      providers: [
        { provide: 'productSlug', useValue: productSlug }
      ]
    });
  }


  updatemeta(title: string, description: string, keywords: string) {
    this.titleService.setTitle(title);

    // ✅ Update meta description
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

    // ✅ Update meta keywords
    this.metaService.updateTag({
      name: 'keywords',
      content: keywords,
    });

      // Add canonical dynamically based on current URL
    this.setCanonicalUrl(window.location.href);
  }

  // private setCanonicalUrl(url: string) {
  //   let link: HTMLLinkElement | null = document.querySelector(
  //     "link[rel='canonical']"
  //   );

  //   if (!link) {
  //     link = document.createElement('link');
  //     link.setAttribute('rel', 'canonical');
  //     document.head.appendChild(link);
  //   }

  //   link.setAttribute('href', url);
  // }
   public setCanonicalUrl(url: string) {
    let link: HTMLLinkElement | null = document.querySelector("link[rel='canonical']");
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }


  // Add this inside DataService
public setFixedCanonical(url: string) {
  let link: HTMLLinkElement | null = document.querySelector("link[rel='canonical']");

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }

  link.setAttribute('href', url); // ✅ always fixed
}

}

