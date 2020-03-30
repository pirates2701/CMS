import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogHelpComponent } from './blog-help.component';

describe('BlogHelpComponent', () => {
  let component: BlogHelpComponent;
  let fixture: ComponentFixture<BlogHelpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BlogHelpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BlogHelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
