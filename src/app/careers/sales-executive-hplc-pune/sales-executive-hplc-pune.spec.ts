import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesExecutiveHplcPune } from './sales-executive-hplc-pune';

describe('SalesExecutiveHplcPune', () => {
  let component: SalesExecutiveHplcPune;
  let fixture: ComponentFixture<SalesExecutiveHplcPune>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesExecutiveHplcPune]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesExecutiveHplcPune);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
