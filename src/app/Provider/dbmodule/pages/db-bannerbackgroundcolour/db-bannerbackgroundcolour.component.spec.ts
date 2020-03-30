import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbBannerbackgroundcolourComponent } from './db-bannerbackgroundcolour.component';

describe('DbBannerbackgroundcolourComponent', () => {
  let component: DbBannerbackgroundcolourComponent;
  let fixture: ComponentFixture<DbBannerbackgroundcolourComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbBannerbackgroundcolourComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbBannerbackgroundcolourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
