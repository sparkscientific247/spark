import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorSalesExecutiveLifeScienceHyderabad } from './senior-sales-executive-life-science-hyderabad';

describe('SeniorSalesExecutiveLifeScienceHyderabad', () => {
  let component: SeniorSalesExecutiveLifeScienceHyderabad;
  let fixture: ComponentFixture<SeniorSalesExecutiveLifeScienceHyderabad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeniorSalesExecutiveLifeScienceHyderabad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeniorSalesExecutiveLifeScienceHyderabad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
