import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyProfileModal } from './company-profile-modal';

describe('CompanyProfileModal', () => {
  let component: CompanyProfileModal;
  let fixture: ComponentFixture<CompanyProfileModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompanyProfileModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyProfileModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
