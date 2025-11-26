import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScasSumicaChemicalAnalysisService } from './scas-sumica-chemical-analysis-service';

describe('ScasSumicaChemicalAnalysisService', () => {
  let component: ScasSumicaChemicalAnalysisService;
  let fixture: ComponentFixture<ScasSumicaChemicalAnalysisService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ScasSumicaChemicalAnalysisService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScasSumicaChemicalAnalysisService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
