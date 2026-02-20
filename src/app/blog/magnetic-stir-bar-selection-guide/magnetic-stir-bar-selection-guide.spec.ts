import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagneticStirBarSelectionGuide } from './magnetic-stir-bar-selection-guide';

describe('MagneticStirBarSelectionGuide', () => {
  let component: MagneticStirBarSelectionGuide;
  let fixture: ComponentFixture<MagneticStirBarSelectionGuide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MagneticStirBarSelectionGuide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MagneticStirBarSelectionGuide);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
