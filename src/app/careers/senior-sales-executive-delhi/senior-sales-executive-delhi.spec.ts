import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorSalesExecutiveDelhi } from './senior-sales-executive-delhi';

describe('SeniorSalesExecutiveDelhi', () => {
  let component: SeniorSalesExecutiveDelhi;
  let fixture: ComponentFixture<SeniorSalesExecutiveDelhi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeniorSalesExecutiveDelhi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeniorSalesExecutiveDelhi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
