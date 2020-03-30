import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeProviderPasswordComponent } from './change-provider-password.component';

describe('ChangeProviderPasswordComponent', () => {
  let component: ChangeProviderPasswordComponent;
  let fixture: ComponentFixture<ChangeProviderPasswordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChangeProviderPasswordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChangeProviderPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
