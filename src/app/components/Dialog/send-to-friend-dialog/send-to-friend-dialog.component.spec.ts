import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SendToFriendDialogComponent } from './send-to-friend-dialog.component';

describe('SendToFriendDialogComponent', () => {
  let component: SendToFriendDialogComponent;
  let fixture: ComponentFixture<SendToFriendDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SendToFriendDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SendToFriendDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
