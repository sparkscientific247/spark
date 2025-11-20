import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColumnsAndConsumables } from './columns-and-consumables';

describe('ColumnsAndConsumables', () => {
  let component: ColumnsAndConsumables;
  let fixture: ComponentFixture<ColumnsAndConsumables>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ColumnsAndConsumables]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColumnsAndConsumables);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
