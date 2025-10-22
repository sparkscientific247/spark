import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductSliders } from './product-sliders';

describe('ProductSliders', () => {
  let component: ProductSliders;
  let fixture: ComponentFixture<ProductSliders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductSliders]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductSliders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
