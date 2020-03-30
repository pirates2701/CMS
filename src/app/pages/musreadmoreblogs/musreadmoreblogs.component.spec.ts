import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusreadmoreblogsComponent } from './musreadmoreblogs.component';

describe('MusreadmoreblogsComponent', () => {
  let component: MusreadmoreblogsComponent;
  let fixture: ComponentFixture<MusreadmoreblogsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusreadmoreblogsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusreadmoreblogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
