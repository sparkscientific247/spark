import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubCategoryContent } from './sub-category-content';

describe('SubCategoryContent', () => {
  let component: SubCategoryContent;
  let fixture: ComponentFixture<SubCategoryContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubCategoryContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubCategoryContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
