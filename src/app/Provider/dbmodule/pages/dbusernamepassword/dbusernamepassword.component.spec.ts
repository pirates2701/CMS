import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbusernamepasswordComponent } from './dbusernamepassword.component';

describe('DbusernamepasswordComponent', () => {
  let component: DbusernamepasswordComponent;
  let fixture: ComponentFixture<DbusernamepasswordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbusernamepasswordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbusernamepasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
