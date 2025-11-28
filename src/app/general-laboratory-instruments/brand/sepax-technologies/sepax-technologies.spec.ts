import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SepaxTechnologies } from './sepax-technologies';

describe('SepaxTechnologies', () => {
  let component: SepaxTechnologies;
  let fixture: ComponentFixture<SepaxTechnologies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SepaxTechnologies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SepaxTechnologies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
