import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbResetPasswordComponent } from './db-reset-password.component';

describe('DbResetPasswordComponent', () => {
  let component: DbResetPasswordComponent;
  let fixture: ComponentFixture<DbResetPasswordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbResetPasswordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbResetPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
