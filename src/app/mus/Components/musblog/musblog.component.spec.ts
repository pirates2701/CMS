import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusblogComponent } from './musblog.component';

describe('MusblogComponent', () => {
  let component: MusblogComponent;
  let fixture: ComponentFixture<MusblogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusblogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusblogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
