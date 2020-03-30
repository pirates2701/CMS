import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbbasicinfoComponent } from './dbbasicinfo.component';

describe('DbbasicinfoComponent', () => {
  let component: DbbasicinfoComponent;
  let fixture: ComponentFixture<DbbasicinfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbbasicinfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbbasicinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
