import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbmainComponent } from './dbmain.component';

describe('DbmainComponent', () => {
  let component: DbmainComponent;
  let fixture: ComponentFixture<DbmainComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbmainComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbmainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
