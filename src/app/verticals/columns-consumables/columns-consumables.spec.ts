import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColumnsConsumables } from './columns-consumables';

describe('ColumnsConsumables', () => {
  let component: ColumnsConsumables;
  let fixture: ComponentFixture<ColumnsConsumables>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ColumnsConsumables]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColumnsConsumables);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
