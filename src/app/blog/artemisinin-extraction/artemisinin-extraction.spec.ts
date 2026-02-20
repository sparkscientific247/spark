import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtemisininExtraction } from './artemisinin-extraction';

describe('ArtemisininExtraction', () => {
  let component: ArtemisininExtraction;
  let fixture: ComponentFixture<ArtemisininExtraction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArtemisininExtraction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtemisininExtraction);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
