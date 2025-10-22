import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MsHProa } from './ms-h-proa';

describe('MsHProa', () => {
  let component: MsHProa;
  let fixture: ComponentFixture<MsHProa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MsHProa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MsHProa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
