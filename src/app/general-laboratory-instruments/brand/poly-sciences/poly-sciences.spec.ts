import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolySciences } from './poly-sciences';

describe('PolySciences', () => {
  let component: PolySciences;
  let fixture: ComponentFixture<PolySciences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolySciences]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolySciences);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
