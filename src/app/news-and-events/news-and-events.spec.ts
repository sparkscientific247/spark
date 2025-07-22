import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsAndEvents } from './news-and-events';

describe('NewsAndEvents', () => {
  let component: NewsAndEvents;
  let fixture: ComponentFixture<NewsAndEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewsAndEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsAndEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
