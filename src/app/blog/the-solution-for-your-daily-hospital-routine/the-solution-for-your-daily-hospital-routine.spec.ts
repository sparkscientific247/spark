import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheSolutionForYourDailyHospitalRoutine } from './the-solution-for-your-daily-hospital-routine';

describe('TheSolutionForYourDailyHospitalRoutine', () => {
  let component: TheSolutionForYourDailyHospitalRoutine;
  let fixture: ComponentFixture<TheSolutionForYourDailyHospitalRoutine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TheSolutionForYourDailyHospitalRoutine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TheSolutionForYourDailyHospitalRoutine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
