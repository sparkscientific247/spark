import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer';

describe('MagneticHotplateStirrer', () => {
  let component: MagneticHotplateStirrer;
  let fixture: ComponentFixture<MagneticHotplateStirrer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MagneticHotplateStirrer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MagneticHotplateStirrer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
