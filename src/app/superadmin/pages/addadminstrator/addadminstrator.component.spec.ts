import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddadminstratorComponent } from './addadminstrator.component';

describe('AddadminstratorComponent', () => {
  let component: AddadminstratorComponent;
  let fixture: ComponentFixture<AddadminstratorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddadminstratorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddadminstratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
