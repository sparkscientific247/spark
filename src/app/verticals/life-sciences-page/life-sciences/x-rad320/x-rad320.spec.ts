import { ComponentFixture, TestBed } from '@angular/core/testing';

import { XRad320 } from './x-rad320';

describe('XRad320', () => {
  let component: XRad320;
  let fixture: ComponentFixture<XRad320>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [XRad320]
    })
    .compileComponents();

    fixture = TestBed.createComponent(XRad320);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
