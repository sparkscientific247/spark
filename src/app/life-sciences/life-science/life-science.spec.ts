import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifeScience } from './life-science';

describe('LifeScience', () => {
  let component: LifeScience;
  let fixture: ComponentFixture<LifeScience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LifeScience]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifeScience);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
