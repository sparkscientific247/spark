import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganoidsSpheroids } from './organoids-spheroids';

describe('OrganoidsSpheroids', () => {
  let component: OrganoidsSpheroids;
  let fixture: ComponentFixture<OrganoidsSpheroids>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrganoidsSpheroids]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganoidsSpheroids);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
