import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivacyPolicyStatement } from './privacy-policy-statement';

describe('PrivacyPolicyStatement', () => {
  let component: PrivacyPolicyStatement;
  let fixture: ComponentFixture<PrivacyPolicyStatement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrivacyPolicyStatement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivacyPolicyStatement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
