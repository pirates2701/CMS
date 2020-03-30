import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbmembershipplanComponent } from './dbmembershipplan.component';

describe('DbmembershipplanComponent', () => {
  let component: DbmembershipplanComponent;
  let fixture: ComponentFixture<DbmembershipplanComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbmembershipplanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbmembershipplanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
