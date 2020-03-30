import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SeemorevideosComponent } from './seemorevideos.component';

describe('SeemorevideosComponent', () => {
  let component: SeemorevideosComponent;
  let fixture: ComponentFixture<SeemorevideosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SeemorevideosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeemorevideosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
