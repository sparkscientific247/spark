import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HighQualityPcrSolutions } from './high-quality-pcr-solutions';

describe('HighQualityPcrSolutions', () => {
  let component: HighQualityPcrSolutions;
  let fixture: ComponentFixture<HighQualityPcrSolutions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HighQualityPcrSolutions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HighQualityPcrSolutions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
