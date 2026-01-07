import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesExecutiveLifeScienceKolkata } from './sales-executive-life-science-kolkata';

describe('SalesExecutiveLifeScienceKolkata', () => {
  let component: SalesExecutiveLifeScienceKolkata;
  let fixture: ComponentFixture<SalesExecutiveLifeScienceKolkata>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesExecutiveLifeScienceKolkata]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesExecutiveLifeScienceKolkata);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
