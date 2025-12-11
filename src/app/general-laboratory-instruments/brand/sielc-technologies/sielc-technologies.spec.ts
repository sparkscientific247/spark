import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SielcTechnologies } from './sielc-technologies';

describe('SielcTechnologies', () => {
  let component: SielcTechnologies;
  let fixture: ComponentFixture<SielcTechnologies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SielcTechnologies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SielcTechnologies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
