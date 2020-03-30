import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadphotovideoComponent } from './uploadphotovideo.component';

describe('UploadphotovideoComponent', () => {
  let component: UploadphotovideoComponent;
  let fixture: ComponentFixture<UploadphotovideoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadphotovideoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadphotovideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
