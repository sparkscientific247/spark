import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OdysseyXf } from './odyssey-xf';

describe('OdysseyXf', () => {
  let component: OdysseyXf;
  let fixture: ComponentFixture<OdysseyXf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OdysseyXf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OdysseyXf);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
