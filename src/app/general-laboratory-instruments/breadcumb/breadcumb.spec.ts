import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Breadcumb } from './breadcumb';

describe('Breadcumb', () => {
  let component: Breadcumb;
  let fixture: ComponentFixture<Breadcumb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Breadcumb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Breadcumb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
