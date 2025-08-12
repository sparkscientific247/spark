import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hp550S } from './hp550-s';

describe('Hp550S', () => {
  let component: Hp550S;
  let fixture: ComponentFixture<Hp550S>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hp550S]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hp550S);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
