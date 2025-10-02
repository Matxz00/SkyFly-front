import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoFaVerification } from './two-fa-verification';

describe('TwoFaVerification', () => {
  let component: TwoFaVerification;
  let fixture: ComponentFixture<TwoFaVerification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TwoFaVerification]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TwoFaVerification);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
