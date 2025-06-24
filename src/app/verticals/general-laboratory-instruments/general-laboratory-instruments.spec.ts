import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralLaboratoryInstruments } from './general-laboratory-instruments';

describe('GeneralLaboratoryInstruments', () => {
  let component: GeneralLaboratoryInstruments;
  let fixture: ComponentFixture<GeneralLaboratoryInstruments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GeneralLaboratoryInstruments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneralLaboratoryInstruments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
