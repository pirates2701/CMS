import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbuploadpdfComponent } from './dbuploadpdf.component';

describe('DbuploadpdfComponent', () => {
  let component: DbuploadpdfComponent;
  let fixture: ComponentFixture<DbuploadpdfComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbuploadpdfComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbuploadpdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
