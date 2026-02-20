import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds } from './practical-tips-for-reproducible-western-blots-every-researcher-needs';

describe('PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds', () => {
  let component: PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds;
  let fixture: ComponentFixture<PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
