import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusreadmorecontentComponent } from './musreadmorecontent.component';

describe('MusreadmorecontentComponent', () => {
  let component: MusreadmorecontentComponent;
  let fixture: ComponentFixture<MusreadmorecontentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusreadmorecontentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusreadmorecontentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
