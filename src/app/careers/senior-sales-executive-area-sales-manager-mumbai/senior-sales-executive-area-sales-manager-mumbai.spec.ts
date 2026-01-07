import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorSalesExecutiveAreaSalesManagerMumbai } from './senior-sales-executive-area-sales-manager-mumbai';

describe('SeniorSalesExecutiveAreaSalesManagerMumbai', () => {
  let component: SeniorSalesExecutiveAreaSalesManagerMumbai;
  let fixture: ComponentFixture<SeniorSalesExecutiveAreaSalesManagerMumbai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeniorSalesExecutiveAreaSalesManagerMumbai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeniorSalesExecutiveAreaSalesManagerMumbai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
