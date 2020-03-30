import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbPhotoVideoComponent } from './db-photo-video.component';

describe('DbPhotoVideoComponent', () => {
  let component: DbPhotoVideoComponent;
  let fixture: ComponentFixture<DbPhotoVideoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbPhotoVideoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbPhotoVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
