import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots } from './are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots';

describe('AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots', () => {
  let component: AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots;
  let fixture: ComponentFixture<AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
