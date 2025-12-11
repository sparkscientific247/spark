import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NanoChrom } from './nano-chrom';

describe('NanoChrom', () => {
  let component: NanoChrom;
  let fixture: ComponentFixture<NanoChrom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NanoChrom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NanoChrom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
