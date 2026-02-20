import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WesternBlotReproducibilityIssues } from './western-blot-reproducibility-issues';

describe('WesternBlotReproducibilityIssues', () => {
  let component: WesternBlotReproducibilityIssues;
  let fixture: ComponentFixture<WesternBlotReproducibilityIssues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WesternBlotReproducibilityIssues]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WesternBlotReproducibilityIssues);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
