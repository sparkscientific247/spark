import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolyLc } from './poly-lc';

describe('PolyLc', () => {
  let component: PolyLc;
  let fixture: ComponentFixture<PolyLc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolyLc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolyLc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
