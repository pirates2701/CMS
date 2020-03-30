import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadmorecontentComponent } from './readmorecontent.component';

describe('ReadmorecontentComponent', () => {
  let component: ReadmorecontentComponent;
  let fixture: ComponentFixture<ReadmorecontentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReadmorecontentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReadmorecontentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
