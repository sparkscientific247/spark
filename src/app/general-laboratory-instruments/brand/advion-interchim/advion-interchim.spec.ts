import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdvionInterchim } from './advion-interchim';

describe('AdvionInterchim', () => {
  let component: AdvionInterchim;
  let fixture: ComponentFixture<AdvionInterchim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdvionInterchim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdvionInterchim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
