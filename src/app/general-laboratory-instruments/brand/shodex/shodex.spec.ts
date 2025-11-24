import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shodex } from './shodex';

describe('Shodex', () => {
  let component: Shodex;
  let fixture: ComponentFixture<Shodex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Shodex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shodex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
