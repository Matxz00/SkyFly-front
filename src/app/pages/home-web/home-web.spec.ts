import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeWeb } from './home-web';

describe('HomeWeb', () => {
  let component: HomeWeb;
  let fixture: ComponentFixture<HomeWeb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeWeb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeWeb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
