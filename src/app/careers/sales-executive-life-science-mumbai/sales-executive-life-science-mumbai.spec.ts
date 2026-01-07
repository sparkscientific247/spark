import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesExecutiveLifeScienceMumbai } from './sales-executive-life-science-mumbai';

describe('SalesExecutiveLifeScienceMumbai', () => {
  let component: SalesExecutiveLifeScienceMumbai;
  let fixture: ComponentFixture<SalesExecutiveLifeScienceMumbai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesExecutiveLifeScienceMumbai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesExecutiveLifeScienceMumbai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
