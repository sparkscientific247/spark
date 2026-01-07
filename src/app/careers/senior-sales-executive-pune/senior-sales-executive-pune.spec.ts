import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorSalesExecutivePune } from './senior-sales-executive-pune';

describe('SeniorSalesExecutivePune', () => {
  let component: SeniorSalesExecutivePune;
  let fixture: ComponentFixture<SeniorSalesExecutivePune>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeniorSalesExecutivePune]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeniorSalesExecutivePune);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
