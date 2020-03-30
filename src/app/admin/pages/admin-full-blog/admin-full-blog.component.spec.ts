import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFullBlogComponent } from './admin-full-blog.component';

describe('AdminFullBlogComponent', () => {
  let component: AdminFullBlogComponent;
  let fixture: ComponentFixture<AdminFullBlogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminFullBlogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFullBlogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
