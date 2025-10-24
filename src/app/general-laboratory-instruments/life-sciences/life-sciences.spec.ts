import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifeSciences } from './life-sciences';

describe('LifeSciences', () => {
  let component: LifeSciences;
  let fixture: ComponentFixture<LifeSciences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LifeSciences]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifeSciences);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
