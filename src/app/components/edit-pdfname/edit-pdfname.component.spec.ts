import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPdfnameComponent } from './edit-pdfname.component';

describe('EditPdfnameComponent', () => {
  let component: EditPdfnameComponent;
  let fixture: ComponentFixture<EditPdfnameComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditPdfnameComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditPdfnameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
