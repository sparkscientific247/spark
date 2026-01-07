import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorSalesExecutiveLifeScienceMumbai } from './senior-sales-executive-life-science-mumbai';

describe('SeniorSalesExecutiveLifeScienceMumbai', () => {
  let component: SeniorSalesExecutiveLifeScienceMumbai;
  let fixture: ComponentFixture<SeniorSalesExecutiveLifeScienceMumbai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeniorSalesExecutiveLifeScienceMumbai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeniorSalesExecutiveLifeScienceMumbai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
