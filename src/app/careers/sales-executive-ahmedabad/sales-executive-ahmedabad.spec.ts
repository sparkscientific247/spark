import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesExecutiveAhmedabad } from './sales-executive-ahmedabad';

describe('SalesExecutiveAhmedabad', () => {
  let component: SalesExecutiveAhmedabad;
  let fixture: ComponentFixture<SalesExecutiveAhmedabad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesExecutiveAhmedabad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesExecutiveAhmedabad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
