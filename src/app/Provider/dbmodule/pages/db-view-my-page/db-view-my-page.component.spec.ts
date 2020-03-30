import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbViewMyPageComponent } from './db-view-my-page.component';

describe('DbViewMyPageComponent', () => {
  let component: DbViewMyPageComponent;
  let fixture: ComponentFixture<DbViewMyPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbViewMyPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbViewMyPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
