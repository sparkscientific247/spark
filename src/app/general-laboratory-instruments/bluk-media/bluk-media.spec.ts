import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlukMedia } from './bluk-media';

describe('BlukMedia', () => {
  let component: BlukMedia;
  let fixture: ComponentFixture<BlukMedia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BlukMedia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlukMedia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
