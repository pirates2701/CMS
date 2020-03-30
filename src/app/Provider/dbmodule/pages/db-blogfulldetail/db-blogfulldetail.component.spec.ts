import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbBlogfulldetailComponent } from './db-blogfulldetail.component';

describe('DbBlogfulldetailComponent', () => {
  let component: DbBlogfulldetailComponent;
  let fixture: ComponentFixture<DbBlogfulldetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbBlogfulldetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbBlogfulldetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
