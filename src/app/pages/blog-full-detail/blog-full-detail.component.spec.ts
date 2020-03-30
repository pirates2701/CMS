import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogFullDetailComponent } from './blog-full-detail.component';

describe('BlogFullDetailComponent', () => {
  let component: BlogFullDetailComponent;
  let fixture: ComponentFixture<BlogFullDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BlogFullDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BlogFullDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
