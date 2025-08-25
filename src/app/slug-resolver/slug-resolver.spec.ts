import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlugResolver } from './slug-resolver';

describe('SlugResolver', () => {
  let component: SlugResolver;
  let fixture: ComponentFixture<SlugResolver>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SlugResolver]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlugResolver);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
