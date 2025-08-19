import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesSeniorSalesExecutiveHyderabad } from './sales-senior-sales-executive-hyderabad';

describe('SalesSeniorSalesExecutiveHyderabad', () => {
  let component: SalesSeniorSalesExecutiveHyderabad;
  let fixture: ComponentFixture<SalesSeniorSalesExecutiveHyderabad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesSeniorSalesExecutiveHyderabad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesSeniorSalesExecutiveHyderabad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
