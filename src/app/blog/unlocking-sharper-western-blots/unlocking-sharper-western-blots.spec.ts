import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnlockingSharperWesternBlots } from './unlocking-sharper-western-blots';

describe('UnlockingSharperWesternBlots', () => {
  let component: UnlockingSharperWesternBlots;
  let fixture: ComponentFixture<UnlockingSharperWesternBlots>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UnlockingSharperWesternBlots]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnlockingSharperWesternBlots);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
