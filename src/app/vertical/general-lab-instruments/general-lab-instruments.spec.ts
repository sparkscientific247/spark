import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralLabInstruments } from './general-lab-instruments';

describe('GeneralLabInstruments', () => {
  let component: GeneralLabInstruments;
  let fixture: ComponentFixture<GeneralLabInstruments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GeneralLabInstruments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneralLabInstruments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
