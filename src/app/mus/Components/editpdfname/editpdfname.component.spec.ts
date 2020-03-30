import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditpdfnameComponent } from './editpdfname.component';

describe('EditpdfnameComponent', () => {
  let component: EditpdfnameComponent;
  let fixture: ComponentFixture<EditpdfnameComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditpdfnameComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditpdfnameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
