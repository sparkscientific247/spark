import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthCare } from './health-care';

describe('HealthCare', () => {
  let component: HealthCare;
  let fixture: ComponentFixture<HealthCare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HealthCare]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HealthCare);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
