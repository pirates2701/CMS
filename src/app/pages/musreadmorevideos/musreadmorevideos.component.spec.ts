import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusreadmorevideosComponent } from './musreadmorevideos.component';

describe('MusreadmorevideosComponent', () => {
  let component: MusreadmorevideosComponent;
  let fixture: ComponentFixture<MusreadmorevideosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusreadmorevideosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusreadmorevideosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
