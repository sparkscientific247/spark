import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductRelatedCategories } from './product-related-categories';

describe('ProductRelatedCategories', () => {
  let component: ProductRelatedCategories;
  let fixture: ComponentFixture<ProductRelatedCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductRelatedCategories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductRelatedCategories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
