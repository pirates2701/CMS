import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderFullAnnouncementsComponent } from './provider-full-announcements.component';

describe('ProviderFullAnnouncementsComponent', () => {
  let component: ProviderFullAnnouncementsComponent;
  let fixture: ComponentFixture<ProviderFullAnnouncementsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProviderFullAnnouncementsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProviderFullAnnouncementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
