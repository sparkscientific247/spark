import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesExecutiveHplcColumnsChromatographyConsumables } from './sales-executive-hplc-columns-chromatography-consumables';

describe('SalesExecutiveHplcColumnsChromatographyConsumables', () => {
  let component: SalesExecutiveHplcColumnsChromatographyConsumables;
  let fixture: ComponentFixture<SalesExecutiveHplcColumnsChromatographyConsumables>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesExecutiveHplcColumnsChromatographyConsumables]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesExecutiveHplcColumnsChromatographyConsumables);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
