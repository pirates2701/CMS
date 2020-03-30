import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbhelpComponent } from './dbhelp.component';

describe('DbhelpComponent', () => {
  let component: DbhelpComponent;
  let fixture: ComponentFixture<DbhelpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbhelpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbhelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
