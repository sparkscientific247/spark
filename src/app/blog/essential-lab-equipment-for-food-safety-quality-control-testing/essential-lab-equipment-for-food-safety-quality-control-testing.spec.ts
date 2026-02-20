import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EssentialLabEquipmentForFoodSafetyQualityControlTesting } from './essential-lab-equipment-for-food-safety-quality-control-testing';

describe('EssentialLabEquipmentForFoodSafetyQualityControlTesting', () => {
  let component: EssentialLabEquipmentForFoodSafetyQualityControlTesting;
  let fixture: ComponentFixture<EssentialLabEquipmentForFoodSafetyQualityControlTesting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EssentialLabEquipmentForFoodSafetyQualityControlTesting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EssentialLabEquipmentForFoodSafetyQualityControlTesting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
