import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaboratoryTechnicianBhopal } from './laboratory-technician-bhopal';

describe('LaboratoryTechnicianBhopal', () => {
  let component: LaboratoryTechnicianBhopal;
  let fixture: ComponentFixture<LaboratoryTechnicianBhopal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LaboratoryTechnicianBhopal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaboratoryTechnicianBhopal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
