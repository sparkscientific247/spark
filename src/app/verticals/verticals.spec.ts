import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Verticals } from './verticals';

describe('Verticals', () => {
  let component: Verticals;
  let fixture: ComponentFixture<Verticals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Verticals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Verticals);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
