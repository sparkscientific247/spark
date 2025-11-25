import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachareyNagel } from './macharey-nagel';

describe('MachareyNagel', () => {
  let component: MachareyNagel;
  let fixture: ComponentFixture<MachareyNagel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MachareyNagel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachareyNagel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
