import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesExecutiveLifeScienceHyderabad } from './sales-executive-life-science-hyderabad';

describe('SalesExecutiveLifeScienceHyderabad', () => {
  let component: SalesExecutiveLifeScienceHyderabad;
  let fixture: ComponentFixture<SalesExecutiveLifeScienceHyderabad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesExecutiveLifeScienceHyderabad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesExecutiveLifeScienceHyderabad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
