import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesSeniorSalesExecutiveMumbai } from './sales-senior-sales-executive-mumbai';

describe('SalesSeniorSalesExecutiveMumbai', () => {
  let component: SalesSeniorSalesExecutiveMumbai;
  let fixture: ComponentFixture<SalesSeniorSalesExecutiveMumbai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesSeniorSalesExecutiveMumbai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesSeniorSalesExecutiveMumbai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
