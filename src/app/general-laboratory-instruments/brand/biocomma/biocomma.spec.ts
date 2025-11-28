import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Biocomma } from './biocomma';

describe('Biocomma', () => {
  let component: Biocomma;
  let fixture: ComponentFixture<Biocomma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Biocomma]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Biocomma);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
