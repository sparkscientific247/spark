import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifeScienceSidebar } from './life-science-sidebar';

describe('LifeScienceSidebar', () => {
  let component: LifeScienceSidebar;
  let fixture: ComponentFixture<LifeScienceSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LifeScienceSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifeScienceSidebar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
