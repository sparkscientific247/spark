import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShinwaChemicalIndustries } from './shinwa-chemical-industries';

describe('ShinwaChemicalIndustries', () => {
  let component: ShinwaChemicalIndustries;
  let fixture: ComponentFixture<ShinwaChemicalIndustries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShinwaChemicalIndustries]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShinwaChemicalIndustries);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
