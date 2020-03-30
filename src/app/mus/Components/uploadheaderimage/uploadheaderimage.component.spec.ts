import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadheaderimageComponent } from './uploadheaderimage.component';

describe('UploadheaderimageComponent', () => {
  let component: UploadheaderimageComponent;
  let fixture: ComponentFixture<UploadheaderimageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadheaderimageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadheaderimageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
