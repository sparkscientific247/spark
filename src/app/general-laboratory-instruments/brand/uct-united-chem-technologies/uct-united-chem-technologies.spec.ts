import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UctUnitedChemTechnologies } from './uct-united-chem-technologies';

describe('UctUnitedChemTechnologies', () => {
  let component: UctUnitedChemTechnologies;
  let fixture: ComponentFixture<UctUnitedChemTechnologies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UctUnitedChemTechnologies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UctUnitedChemTechnologies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
