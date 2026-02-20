import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment } from './ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment';

describe('IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment', () => {
  let component: IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment;
  let fixture: ComponentFixture<IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
