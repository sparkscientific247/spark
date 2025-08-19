import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataAnalystIndore } from './data-analyst-indore';

describe('DataAnalystIndore', () => {
  let component: DataAnalystIndore;
  let fixture: ComponentFixture<DataAnalystIndore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DataAnalystIndore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataAnalystIndore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
