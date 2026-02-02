import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LyoSeries } from './lyo-series';

describe('LyoSeries', () => {
  let component: LyoSeries;
  let fixture: ComponentFixture<LyoSeries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LyoSeries]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LyoSeries);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
