import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifeSciencesPage } from './life-sciences-page';

describe('LifeSciencesPage', () => {
  let component: LifeSciencesPage;
  let fixture: ComponentFixture<LifeSciencesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LifeSciencesPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifeSciencesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
