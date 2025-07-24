import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hotplates } from './hotplates';

describe('Hotplates', () => {
  let component: Hotplates;
  let fixture: ComponentFixture<Hotplates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hotplates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hotplates);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
