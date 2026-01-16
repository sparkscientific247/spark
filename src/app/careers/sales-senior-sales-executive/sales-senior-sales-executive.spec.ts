import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesSeniorSalesExecutive } from './sales-senior-sales-executive';

describe('SalesSeniorSalesExecutive', () => {
  let component: SalesSeniorSalesExecutive;
  let fixture: ComponentFixture<SalesSeniorSalesExecutive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesSeniorSalesExecutive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesSeniorSalesExecutive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
