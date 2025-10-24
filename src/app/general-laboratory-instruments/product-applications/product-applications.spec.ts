import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductApplications } from './product-applications';

describe('ProductApplications', () => {
  let component: ProductApplications;
  let fixture: ComponentFixture<ProductApplications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductApplications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductApplications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
