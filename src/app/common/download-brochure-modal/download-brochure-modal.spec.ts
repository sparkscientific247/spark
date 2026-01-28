import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadBrochureModal } from './download-brochure-modal';

describe('DownloadBrochureModal', () => {
  let component: DownloadBrochureModal;
  let fixture: ComponentFixture<DownloadBrochureModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DownloadBrochureModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadBrochureModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
