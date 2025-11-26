import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VDSOptilab } from './vds-optilab';

describe('VDSOptilab', () => {
  let component: VDSOptilab;
  let fixture: ComponentFixture<VDSOptilab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VDSOptilab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VDSOptilab);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
