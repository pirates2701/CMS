import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InActiveBlogsComponent } from './in-active-blogs.component';

describe('InActiveBlogsComponent', () => {
  let component: InActiveBlogsComponent;
  let fixture: ComponentFixture<InActiveBlogsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InActiveBlogsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InActiveBlogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
