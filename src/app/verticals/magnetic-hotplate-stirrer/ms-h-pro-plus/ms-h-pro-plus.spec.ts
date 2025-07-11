import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MsHProPlus } from './ms-h-pro-plus';

describe('MsHProPlus', () => {
  let component: MsHProPlus;
  let fixture: ComponentFixture<MsHProPlus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MsHProPlus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MsHProPlus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
