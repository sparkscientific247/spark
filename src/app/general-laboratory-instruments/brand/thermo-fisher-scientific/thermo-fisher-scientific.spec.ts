import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThermoFisherScientific } from './thermo-fisher-scientific';

describe('ThermoFisherScientific', () => {
  let component: ThermoFisherScientific;
  let fixture: ComponentFixture<ThermoFisherScientific>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ThermoFisherScientific]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThermoFisherScientific);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
