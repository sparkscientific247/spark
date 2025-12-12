import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NanoMicro } from './nano-micro';

describe('NanoMicro', () => {
  let component: NanoMicro;
  let fixture: ComponentFixture<NanoMicro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NanoMicro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NanoMicro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
