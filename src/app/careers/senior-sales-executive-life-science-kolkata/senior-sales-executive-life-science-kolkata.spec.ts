import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorSalesExecutiveLifeScienceKolkata } from './senior-sales-executive-life-science-kolkata';

describe('SeniorSalesExecutiveLifeScienceKolkata', () => {
  let component: SeniorSalesExecutiveLifeScienceKolkata;
  let fixture: ComponentFixture<SeniorSalesExecutiveLifeScienceKolkata>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeniorSalesExecutiveLifeScienceKolkata]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeniorSalesExecutiveLifeScienceKolkata);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
